import { readFileSync } from 'fs'
import { join } from 'path'
import { renderToStaticMarkup } from 'react-dom/server'
import { SHARE_IMAGE, SITE_ORIGIN } from '@/modules/site'
import { LinkPreview } from '../LinkPreview'

jest.mock('next/head', () => ({ __esModule: true, default: ({ children }: any) => <>{children}</> }))

describe('LinkPreview', () => {
  it('gives Open Graph and X the page title, description and the same absolute image', () => {
    const html = renderToStaticMarkup(<LinkPreview title="A title" description="A description" />)
    const tags = Object.fromEntries(
      [...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)].map((m) => [m[1], m[2]]),
    )
    for (const prefix of ['og', 'twitter']) {
      expect(tags).toMatchObject({
        [`${prefix}:title`]: 'A title',
        [`${prefix}:description`]: 'A description',
        [`${prefix}:image`]: SHARE_IMAGE.url,
        [`${prefix}:image:alt`]: SHARE_IMAGE.alt,
      })
    }
    expect(tags['twitter:card']).toBe('summary_large_image')
    expect(SHARE_IMAGE.url.startsWith(`${SITE_ORIGIN}/`)).toBe(true)
  })

  it('serves a PNG of the declared size, under the 600 KB WhatsApp accepts', () => {
    const png = readFileSync(join(__dirname, '../../public', new URL(SHARE_IMAGE.url).pathname))
    expect(png.subarray(1, 4).toString()).toBe('PNG')
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([SHARE_IMAGE.width, SHARE_IMAGE.height])
    expect(png.length).toBeLessThan(600_000)
  })
})
