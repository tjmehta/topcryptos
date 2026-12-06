/** @jest-environment jsdom */
type Analytics = typeof import('@/modules/analytics')

// The measurement ID is read once at import, as Next inlines it at build time,
// so each case loads a fresh module graph under its own environment.
function load(id: string | undefined): Analytics {
  if (id === undefined) delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  else process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = id
  let mod!: Analytics
  jest.isolateModules(() => {
    mod = jest.requireActual('@/modules/analytics')
  })
  return mod
}

const commands = () => (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>))

const original = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
afterEach(() => {
  delete window.dataLayer
  if (original === undefined) delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  else process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = original
})

test('an empty measurement ID turns analytics off: nothing is queued for Google', () => {
  const analytics = load('')
  analytics.initAnalytics()
  analytics.track('select_method', { algo: 'momentum' })
  analytics.trackPageView()
  expect(window.dataLayer).toBeUndefined()
})

test('with an ID, config is queued once before the first event', () => {
  const analytics = load('G-TEST123')
  analytics.track('star_coin', { symbol: 'BTC', starred: true })
  analytics.initAnalytics()
  analytics.track('share', { page: '/' })

  // gtag.js only runs queued commands that are Arguments objects, not arrays.
  expect(Object.prototype.toString.call(window.dataLayer![0])).toBe('[object Arguments]')
  expect(commands()).toEqual([
    ['js', expect.any(Date)],
    ['config', 'G-TEST123'],
    ['event', 'star_coin', { symbol: 'BTC', starred: true }],
    ['event', 'share', { page: '/' }],
  ])
})

test('without an override the committed Topcryptos ID is used', () => {
  const analytics = load(undefined)
  analytics.initAnalytics()
  expect(commands()).toContainEqual(['config', 'G-DCM5EVJM1G'])
})

test('page views carry the current location', () => {
  const analytics = load('G-TEST123')
  window.history.pushState({}, '', '/hourly?h=12')
  analytics.trackPageView()
  expect(commands().at(-1)).toEqual([
    'event', 'page_view', { page_location: 'http://localhost/hourly?h=12', page_title: document.title },
  ])
})

test('outbound links are other http(s) origins only', () => {
  const { outboundDomain } = load('')
  const origin = 'https://topcryptos.io'
  expect(outboundDomain('https://coinmarketcap.com/currencies/bitcoin/', origin)).toBe('coinmarketcap.com')
  expect(outboundDomain('https://meownero.com', origin)).toBe('meownero.com')
  expect(outboundDomain('/hourly?h=12', origin)).toBeNull()
  expect(outboundDomain('https://topcryptos.io/breakouts', origin)).toBeNull()
  expect(outboundDomain('mailto:hi@example.com', origin)).toBeNull()
})
