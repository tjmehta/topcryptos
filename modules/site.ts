// Public origin of the deployed site. The canonical URLs emitted by the pages
// and the <loc> entries in public/sitemap.xml must agree byte for byte, so both
// derive from this one value (guarded by modules/__tests__/site.test.ts).
export const SITE_ORIGIN = 'https://topcryptos.io'
export const METHODOLOGY_PATH = '/methodology'

// Query parameters (days, algo, exchange, ...) are view state, not separate
// pages, so every variant points search engines at the bare route.
export function canonicalUrl(path: string): string {
  return new URL(path, SITE_ORIGIN).toString()
}

// Picture shown when any page is shared, made by scripts/og-card.mjs. Apps keep
// it by address, so a new picture needs a new file name.
export const SHARE_IMAGE = {
  url: canonicalUrl('/og-v1.png'),
  width: 1200,
  height: 630,
  alt: 'Top Cryptos, above its chart of coins’ market-cap ranks over time: gaining coins in green, falling coins in red.',
}

// GA4 measurement ID for the "Topcryptos" property (567502251, web stream
// 16486821295) in the OFFLN account. It is public (it ships in every page), so
// the constant may be committed. NEXT_PUBLIC_GA_MEASUREMENT_ID overrides it at
// build time; setting it to an empty string turns analytics off, so no tag
// loads and nothing is sent to Google (modules/analytics.ts).
const GA_MEASUREMENT_ID_DEFAULT = 'G-DCM5EVJM1G'
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? GA_MEASUREMENT_ID_DEFAULT
