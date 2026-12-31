#!/usr/bin/env node
// Renders public/og-v1.png, the 1200x630 picture shown when a link to the site
// is shared, with headless Chrome:
//
//   node scripts/og-card.mjs [chromePath]    (default google-chrome)
//
// Apps such as WhatsApp crop it to the centre 630x630, so the name and chart
// sit inside that square with a 40px margin; the render fails if either leaves
// it. The chart is the site's own (scripts/og-chart.svg), gaining and falling
// coins alike, with no coin names or returns: a shared picture outlives its
// numbers. Colors and type follow styles/globals.css and SiteHeader. Needs
// network access for the webfont.
//
// Apps keep a preview image by its address. To replace the picture once it is
// live, write og-v2.png, point modules/site.ts at it and keep the old file.

import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const chrome = process.argv[2] ?? 'google-chrome'
const out = fileURLToPath(new URL('../public/og-v1.png', import.meta.url))
const chart = readFileSync(new URL('./og-chart.svg', import.meta.url), 'utf8')

const html = `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif&display=block">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; color: oklch(0.94 0.004 260);
    background: linear-gradient(oklch(0.245 0.024 268), oklch(0.31 0.032 268)); -webkit-font-smoothing: antialiased; }
  .safe { position: absolute; left: 325px; top: 40px; width: 550px; height: 550px;
    display: flex; flex-direction: column; align-items: center; gap: 26px; }
  h1 { font: 400 144px/0.86 'Instrument Serif'; letter-spacing: -0.025em; white-space: nowrap; }
  .panel { flex: 1; min-height: 0; width: 100%; padding: 14px 0; overflow: hidden; border-radius: 22px;
    border: 1px solid oklch(1 0 0 / 0.2); background: linear-gradient(#0f1214, #21242c); }
  svg { display: block; width: 100%; height: 100%; fill: none; stroke-linecap: round; stroke-linejoin: round; }
  path { vector-effect: non-scaling-stroke; }
  .gain { stroke: #35d1ae; }
  .loss { stroke: #ff5f5f; }
</style></head>
<body><div class="safe"><h1><span>Top Cryptos</span></h1><div class="panel">${chart}</div></div>
<script>
  document.fonts.load("400 20px 'Instrument Serif'").then((faces) => {
    const outside = [...document.querySelectorAll('h1 span, .panel')].some((el) => {
      const r = el.getBoundingClientRect()
      return !r.width || r.left < 325 || r.right > 875 || r.bottom > 590
    })
    document.title = !faces.length ? 'the webfont did not load' : outside ? 'content leaves the centre square' : 'ok'
  })
</script>
</body></html>`

const work = mkdtempSync(join(tmpdir(), 'og-card-'))
try {
  const page = join(work, 'card.html')
  writeFileSync(page, html)
  const shot = join(work, 'card.png')
  // One launch for both: Chrome can take half a minute to exit on a Mac.
  const dom = execFileSync(chrome, [
    '--headless=new',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=15000',
    `--user-data-dir=${join(work, 'profile')}`,
    '--dump-dom',
    `--screenshot=${shot}`,
    pathToFileURL(page).href,
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 90_000 })
  const verdict = dom.match(/<title>([^<]*)<\/title>/)?.[1] ?? 'the page did not finish'
  if (verdict !== 'ok') throw new Error(verdict)
  copyFileSync(shot, out)
  console.log(out)
} finally {
  rmSync(work, { recursive: true, force: true })
}
