import { readFileSync } from 'fs'
import { join } from 'path'

import { METHODOLOGY_PATH, SITE_ORIGIN, canonicalUrl } from '../site'

const publicDir = join(__dirname, '..', '..', 'public')
const publicPaths = ['/', '/hourly', '/breakouts', METHODOLOGY_PATH]

describe('site crawl controls', () => {
  it('canonical URLs collapse query variants onto the bare route', () => {
    expect(canonicalUrl('/')).toBe('https://topcryptos.io/')
    expect(canonicalUrl('/hourly')).toBe('https://topcryptos.io/hourly')
    expect(canonicalUrl('/breakouts')).toBe('https://topcryptos.io/breakouts')
    expect(canonicalUrl(METHODOLOGY_PATH)).toBe('https://topcryptos.io/methodology')
  })

  it('sitemap.xml lists exactly the public pages, as their canonical URLs', () => {
    const xml = readFileSync(join(publicDir, 'sitemap.xml'), 'utf8')
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    expect(locs).toEqual(publicPaths.map(canonicalUrl))
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')
    expect(xml).not.toMatch(/\/api\//)
    expect(locs.some((loc) => loc.includes('?'))).toBe(false)
  })

  it('robots.txt keeps the API off crawlers and points at the sitemap', () => {
    const robots = readFileSync(join(publicDir, 'robots.txt'), 'utf8')
    expect(robots).toMatch(/^User-agent: \*$/m)
    expect(robots).toMatch(/^Disallow: \/api\/$/m)
    expect(robots).toMatch(new RegExp(`^Sitemap: ${SITE_ORIGIN}/sitemap.xml$`, 'm'))
  })

  it('llms.txt links exactly the public pages on this site by their canonical URLs', () => {
    const llms = readFileSync(join(publicDir, 'llms.txt'), 'utf8')
    expect(llms).toMatch(/^# Top Cryptos$/m)
    const links = [...llms.matchAll(/\]\((https:[^)]+)\)/g)]
      .map((m) => m[1])
      .filter((link) => new URL(link).origin === SITE_ORIGIN)
    expect(links).toEqual(publicPaths.map(canonicalUrl))
    expect(llms).not.toMatch(/\/api\//)
  })
})
