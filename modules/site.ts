// Public origin of the deployed site. The canonical URLs emitted by the pages
// and the <loc> entries in public/sitemap.xml must agree byte for byte, so both
// derive from this one value (guarded by modules/__tests__/site.test.ts).
export const SITE_ORIGIN = 'https://topcryptos.io'

// Query parameters (days, algo, exchange, ...) are view state, not separate
// pages, so every variant points search engines at the bare route.
export function canonicalUrl(path: string): string {
  return new URL(path, SITE_ORIGIN).toString()
}

// GA4 measurement ID for the "Topcryptos" property in the OFFLN account. It is
// public (it ships in every page), so the constant may be committed. Empty
// means no tag loads and nothing is sent to Google (modules/analytics.ts).
// NEXT_PUBLIC_GA_MEASUREMENT_ID overrides it at build time.
const GA_MEASUREMENT_ID_DEFAULT = ''
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || GA_MEASUREMENT_ID_DEFAULT
