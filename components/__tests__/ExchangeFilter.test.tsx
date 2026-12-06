import { renderToString } from 'react-dom/server'

import { ExchangeFilter } from '../ExchangeFilter'

const html = (exchanges: Parameters<typeof ExchangeFilter>[0]['exchanges']) =>
  renderToString(<ExchangeFilter exchanges={exchanges} selected={[]} onChange={() => {}} />)

test('server HTML for a list still loading makes no availability claim', () => {
  const out = html(null)
  expect(out).not.toMatch(/unavailable/i)
  expect(out).toContain('aria-busy="true"')
  expect(out).toContain('aria-label="Filter by exchange"')
})

test('only a settled empty list says the exchanges are unavailable', () => {
  expect(html([])).toContain('Exchanges unavailable')
  const loaded = html([{ id: 'kraken', name: 'Kraken', rank: 1 } as any])
  expect(loaded).toContain('All exchanges')
  expect(loaded).not.toMatch(/unavailable|aria-busy/i)
})
