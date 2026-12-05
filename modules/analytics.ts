import { GA_MEASUREMENT_ID } from '@/modules/site'

/**
 * GA4 through the standard gtag `dataLayer` queue. Commands queue here until
 * gtag.js (loaded by pages/_app.tsx) arrives, so call order is the only
 * ordering that matters: `js` and `config` go first, once, before any event.
 * `config` sends the landing page_view; later page views come from
 * trackPageView on path changes.
 *
 * With no measurement ID every function is a no-op and nothing reaches Google.
 * Parameters must never carry personal data.
 */
type Params = Record<string, string | number | boolean>

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

let configured = false

function gtag(..._command: unknown[]) {
  window.dataLayer = window.dataLayer || []
  // gtag.js only executes queued commands pushed as an Arguments object.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

function ready(): boolean {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return false
  if (!configured) {
    configured = true
    gtag('js', new Date())
    gtag('config', GA_MEASUREMENT_ID)
  }
  return true
}

/** Queues the gtag config, which sends the landing page_view. */
export function initAnalytics(): void {
  ready()
}

export function track(event: string, params?: Params): void {
  if (ready()) gtag('event', event, params)
}

export function trackPageView(): void {
  track('page_view', { page_location: window.location.href, page_title: document.title })
}

/** Hostname of an http(s) link that leaves this site, else null. */
export function outboundDomain(href: string, origin: string): string | null {
  try {
    const url = new URL(href, origin)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    return url.origin === origin ? null : url.hostname
  } catch {
    return null
  }
}
