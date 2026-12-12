import type { GetStaticProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { SiteHeader } from '@/components/SiteHeader'
import {
  faqJsonLd,
  serializeJsonLd,
  websiteJsonLd,
} from '@/modules/rankingSummary'
import { METHODOLOGY_PATH, SITE_ORIGIN, canonicalUrl } from '@/modules/site'
import styles from '@/styles/Methodology.module.css'

const title = 'Top Cryptos — How the rankings work'
const headline = 'How Top Cryptos ranks'
const description =
  'Top Cryptos ranks the 500 largest cryptocurrencies by how strongly they have moved over a window you choose, from 3 hours to 90 days.'
const lede =
  description +
  ' A gainers list sorts by the change between two prices. The default Classic score also measures acceleration between observations, using daily snapshots on Daily and hourly snapshots on Hourly. Coins with too little history sit out.'
const reviewed = '2026-12-12'
const canonical = canonicalUrl(METHODOLOGY_PATH)

const overview = [
  {
    label: 'What it ranks',
    text: 'The 500 largest coins by market cap, counting only coins worth more than $10 million, from CoinMarketCap listings saved every hour.',
  },
  {
    label: 'How',
    text: 'The default Classic score combines three percentile ranks: price momentum (70%), price acceleration (20%) and market-cap rank acceleration (10%).',
  },
  {
    label: 'What it is not',
    text: 'A forecast. Scores describe past prices. They do not predict returns or tell you when to buy or sell.',
  },
]

const sections = {
  universe: 'What gets ranked',
  classic: 'The Classic score',
  history: 'Coins with too little history',
  methods: 'Other ranking methods',
  breakouts: 'The Breakouts screen',
  compare: 'How this differs from a gainers list',
  research: 'What the research says',
  limits: 'What Top Cryptos does not do',
  faq: 'Questions',
}

const faq = [
  {
    q: 'How do I find the coins with the strongest momentum over the last 10 days?',
    a: 'Open the Daily page at topcryptos.io. It uses a 10-day window by default and sorts coins by Classic score, which weighs price momentum, price acceleration and market-cap rank acceleration. To sort by price return alone, choose the Momentum method.',
  },
  {
    q: 'Is there a free site that ranks cryptocurrencies by momentum rather than 24-hour change?',
    a: 'Yes. Top Cryptos is free and needs no account. It ranks the 500 largest coins over windows of 3 to 90 days or 3 to 24 hours, with five methods: Classic, Momentum, Trend quality, Cumulative and Hybrid.',
  },
  {
    q: 'How does the Top Cryptos breakout screen decide what counts as a breakout?',
    a: 'It checks the 50 Coinbase or Kraken USD pairs with the most estimated 24-hour dollar volume. A pair qualifies when its daily close two UTC days ago is above the highest high of the earlier candles in the view, 7 by default. Pairs need 60 consecutive complete daily candles, enough candles for the chosen view and a $1 million median daily dollar volume over the previous 20 days.',
  },
  {
    q: 'How are the hourly rankings different from the daily ones?',
    a: 'They use the same methods and history rules with hourly observations across 3 to 24 UTC hours, 6 hours by default. Daily uses daily observations. The Hourly page refreshes every five minutes while its tab is visible.',
  },
  {
    q: 'How does Top Cryptos measure whether a coin’s market-cap rank is improving?',
    a: 'Classic gives 10% of its weight to rank acceleration: whether a coin is climbing the market-cap ranking faster over the window. On a wide screen, the Rank Δ column in the table shows how many places each coin moved; sort by it to see the biggest climbers.',
  },
  {
    q: 'Does a high score mean a coin will keep rising?',
    a: 'No. Scores describe how a coin’s price has moved. They have not been shown to predict future returns.',
  },
]

const papers = [
  {
    name: 'Liu & Tsyvinski, RFS 2021',
    url: 'https://academic.oup.com/rfs/article/34/6/2689/5912024',
  },
  {
    name: 'Liu, Tsyvinski & Wu, JF 2022',
    url: 'https://onlinelibrary.wiley.com/doi/10.1111/jofi.13119',
  },
]

const publisher = {
  '@type': 'Organization',
  name: 'Top Cryptos',
  url: SITE_ORIGIN,
}
const jsonLd = serializeJsonLd([
  websiteJsonLd(),
  {
    '@type': 'TechArticle',
    headline,
    description: lede,
    dateModified: reviewed,
    author: publisher,
    publisher,
    mainEntityOfPage: canonical,
    citation: papers.map(({ url }) => url),
  },
  { ...faqJsonLd(faq), url: canonical },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: canonicalUrl('/'),
      },
      { '@type': 'ListItem', position: 2, name: headline, item: canonical },
    ],
  },
])

const comparisonColumns = [
  'Ranks by',
  'Periods',
  'Coins included',
  'Strengths and limits',
] as const
const comparison: {
  name: string
  url?: string
  cells: [ReactNode, ReactNode, ReactNode, ReactNode]
}[] = [
  {
    name: 'Top Cryptos',
    cells: [
      'Classic score: percentile ranks of price momentum, price acceleration and market-cap rank acceleration. Four other methods.',
      '3 to 90 UTC days, or 3 to 24 UTC hours',
      '500 largest by market cap, over $10 million. Coins with too little history sit out.',
      'Limits: the shortest window is 3 hours, with hourly observations, no alerts and no volume filter in the score.',
    ],
  },
  {
    name: 'CoinGecko Top Gainers',
    url: 'https://www.coingecko.com/en/crypto-gainers-losers',
    cells: [
      'Price change over the chosen period',
      '1 hour, 24 hours (default), 7, 14, 30 or 60 days, 1 year',
      <>
        Top 1,000 by default; top 100, top 300 or all coins. Only coins with at
        least{' '}
        <a href="https://docs.coingecko.com/reference/coins-top-gainers-losers">
          $50,000 of 24-hour volume
        </a>
        .
      </>,
      <>
        Stronger at: wider coverage, a 1-hour view and a 1-year view, and{' '}
        <a href="https://www.coingecko.com/en/methodology">
          prices aggregated across many exchanges
        </a>
        .
      </>,
    ],
  },
  {
    name: 'CoinMarketCap Gainers & Losers',
    url: 'https://coinmarketcap.com/gainers-losers/',
    cells: [
      'Price change over the chosen timeframe',
      '24 hours by default',
      'Top 100 by default. Only coins with more than $50,000 of 24-hour volume.',
      'Stronger at: gainers and losers side by side, 24-hour volume on every row, and Trending and Recently Added lists one tap away.',
    ],
  },
  {
    name: 'TradingView Crypto Gainers',
    url: 'https://www.tradingview.com/markets/cryptocurrencies/prices-gainers/',
    cells: [
      '24-hour price change',
      '24 hours on the gainers list',
      '“Top market cap coins”, in the page’s own words',
      'Stronger at: volume, volume-to-market-cap and a technical rating on every row, and a full screener for building your own filters.',
    ],
  },
]

function ComparisonTable() {
  return (
    <div
      className={styles.comparison}
      role="region"
      aria-labelledby="comparison-caption"
      tabIndex={0}
    >
      <table role="table">
        <caption id="comparison-caption">
          Top Cryptos and three popular gainers lists
        </caption>
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">
              List
            </th>
            {comparisonColumns.map((column) => (
              <th key={column} scope="col" role="columnheader">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {comparison.map(({ name, url, cells }) => (
            <tr key={name} role="row">
              <th scope="row" role="rowheader">
                {url ? <a href={url}>{name}</a> : name}
              </th>
              {comparisonColumns.map((column, index) => (
                <td key={column} role="cell" data-label={column}>
                  {cells[index]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Section({
  id,
  children,
}: {
  id: keyof typeof sections
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 id={id} className="scroll-mt-20 font-display text-3xl leading-tight">
        {sections[id]}
      </h2>
      {children}
    </section>
  )
}

export const getStaticProps: GetStaticProps = () => ({ props: {} })

export default function Methodology() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <link rel="icon" href="/favicon.ico" />
        <script
          key="jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      </Head>
      <SiteHeader />
      <main className="mx-auto max-w-[1120px] px-5 pt-8 pb-14 sm:px-6 lg:pt-9">
        <article
          aria-labelledby="methodology-title"
          className="grid gap-y-9 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-12"
        >
          <header className="lg:col-start-2">
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Methodology
            </p>
            <h1
              id="methodology-title"
              className="mt-2 font-display text-5xl leading-none tracking-tight sm:text-6xl lg:text-[4rem]"
            >
              {headline}
            </h1>
            <p className="mt-4 max-w-[68ch] text-lg leading-relaxed">{lede}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Method last checked against the code on{' '}
              <time dateTime={reviewed}>12 December 2026</time>.
            </p>
            <section aria-label="In short" className="mt-6">
              <dl className="grid divide-y divide-border/70 rounded-xl border border-border/70 bg-card/70 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                {overview.map(({ label, text }) => (
                  <div key={label} className="px-4 py-3.5">
                    <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1.5 leading-relaxed">{text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </header>

          <nav
            aria-label="On this page"
            className="lg:col-start-1 lg:row-span-2 lg:row-start-1"
          >
            <div className="rounded-xl border border-border/70 bg-card/50 px-4 py-3 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-auto lg:rounded-none lg:border-0 lg:bg-transparent lg:px-1 lg:py-1">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                On this page
              </p>
              <ul className="mt-1 text-sm text-muted-foreground">
                {Object.entries(sections).map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={'#' + id}
                      className="block min-h-8 content-center rounded-sm py-1 hover:text-foreground hover:underline"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="flex min-w-0 flex-col gap-9 leading-relaxed lg:col-start-2 [&_a]:underline [&_a]:underline-offset-4 [&_li]:max-w-[68ch] [&_p]:max-w-[68ch]">
            <Section id="universe">
              <p>
                Every hour, Top Cryptos saves CoinMarketCap’s listing of the 500
                largest cryptocurrencies by market cap: each coin’s price,
                market cap and market-cap rank. Coins worth $10 million or less
                are left out.
              </p>
              <p>
                Past buckets normally use those saved listings. The live views
                can use CoinMarketCap’s latest listing for the current bucket
                and fall back to CoinGecko when CoinMarketCap data is
                unavailable.
              </p>
              <p>
                You choose the window. The <Link href="/">Daily page</Link>{' '}
                offers 3, 4, 5, 6, 7, 10, 14, 21, 30, 45, 60 or 90 days, 10 by
                default. The <Link href="/hourly">Hourly page</Link> offers 3,
                6, 9, 12, 18 or 24 hours, 6 by default. Windows count UTC
                calendar days or UTC hours, and the current partial day or hour
                counts as one of them, so a 10-day window is the last nine full
                UTC days plus today so far.
              </p>
              <p>
                The exchange filter changes which coins you see, not their
                scores. Hiding a coin removes it from the field that every other
                coin is ranked against.
              </p>
            </Section>

            <Section id="classic">
              <p>
                Classic is the default. For each coin it measures three things
                over the window:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Price momentum (70%)</strong> — The price change
                  across the window, spread over the whole window. A coin with
                  history for only part of the window is not stretched to look
                  faster.
                </li>
                <li>
                  <strong>Price acceleration (20%)</strong> — Whether the price
                  change sped up or slowed down from one snapshot to the next,
                  added up across the window.
                </li>
                <li>
                  <strong>Rank acceleration (10%)</strong> — Whether the coin is
                  climbing the market-cap ranking faster over the window, or
                  slipping faster.
                </li>
              </ul>
              <p>
                Each measure becomes a signed percentile rank among the coins
                that can be scored. Positive values rank against other positive
                values, and negative values rank against other negative values.
                One extreme mover cannot squash everyone else’s rank the way
                dividing by the biggest move would. The three ranks are weighted
                70/20/10 into a score on a scale from −1000 to 1000.
              </p>
            </Section>

            <Section id="history">
              <p>
                A coin listed four hours ago can show a huge jump that says
                nothing about a 10-day window. So a coin sits out the ranking,
                marked “Insufficient history”, when any of these is true in the
                selected window:
              </p>
              <ol className="list-decimal space-y-2 pl-6">
                <li>
                  It has fewer than three snapshots. Two prices give one change,
                  and acceleration needs three.
                </li>
                <li>Its snapshots cover less than half the window.</li>
                <li>
                  It has fewer than half the snapshots the window should hold.
                </li>
                <li>
                  Two consecutive snapshots are more than two intervals apart
                  (two hours on Hourly, two days on Daily).
                </li>
                <li>
                  Its latest snapshot is more than one interval older than the
                  end of the window.
                </li>
              </ol>
              <p>
                Coins that sit out do not affect anyone else’s percentile rank.
              </p>
            </Section>

            <Section id="methods">
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>
                    <Link href="/?algo=momentum">Momentum</Link>
                  </strong>{' '}
                  — The price return from the start of the window to the end, as
                  a percentile rank. This is the closest to a gainers list.
                </li>
                <li>
                  <strong>Trend quality</strong> — The slope of a straight line
                  fitted to the log of the price, discounted by how well the
                  line fits. A steady climb can beat a single spike of the same
                  size.
                </li>
                <li>
                  <strong>Cumulative</strong> — The time-weighted average change
                  in log price from the first observation, spread over the full
                  window. An early gain held through the window can outrank the
                  same gain made at the end.
                </li>
                <li>
                  <strong>Hybrid</strong> — An equal blend of the Momentum and
                  Cumulative percentile ranks.
                </li>
              </ul>
              <p>
                All five methods use the same coins, windows and history rules.
                Classic stays the default. In a September 2026 study, neither
                Cumulative nor Hybrid met the preset criteria to replace it on
                Daily.
              </p>
            </Section>

            <Section id="breakouts">
              <p>
                The <Link href="/breakouts">Breakouts page</Link> uses public
                daily candles from the selected exchange. It covers the 50
                Coinbase USD spot pairs with the highest estimated dollar volume
                over the last 24 hours, or the 50 Kraken pairs if you switch
                exchange. Stablecoins and fiat pairs are left out.
              </p>
              <p>
                A pair is eligible when it has 60 consecutive complete daily
                candles, enough consecutive candles for the chosen view and an
                estimated median daily dollar volume of at least $1 million over
                the previous 20 days. The signal day is the UTC day two days
                before today. A breakout is a signal-day close above the highest
                high of the earlier candles in the view (7 daily candles by
                default, from 3 to 90). Volume breakout also needs that day’s
                dollar volume to be at least 1.5 times the 20-day median. The
                page lists up to 10 pairs.
              </p>
              <p>
                Breakouts shows the entry day’s opening price when available
                and a reference exit date 30 days after entry. Its target and
                stop formulas come from an earlier study on Binance data. The
                exit policy and target probabilities have yet to be validated
                on Coinbase or Kraken.
              </p>
              <p>
                Exchange data shows what trades on that exchange’s public
                market. It does not show whether you can trade a coin from your
                account or state.
              </p>
            </Section>

            <Section id="compare">
              <p>
                A gainers list sorts coins by their price change over one
                period, usually the last 24 hours. It gives a quick view of what
                just moved. Top Cryptos measures price and rank movement across
                a window you choose. The comparison below was checked against
                each site’s own pages on{' '}
                <time dateTime={reviewed}>12 December 2026</time>.
              </p>
              <ComparisonTable />
              <p>
                Use a gainers list to see what moved today. Use Top Cryptos to
                compare moves over days or weeks and see which coins are
                climbing the market-cap ranking.
              </p>
            </Section>

            <Section id="research">
              <p>
                Academic work finds momentum in cryptocurrency prices. Liu and
                Tsyvinski (Review of Financial Studies, 2021) report time-series
                momentum in the cryptocurrencies they studied. Liu, Tsyvinski
                and Wu (Journal of Finance, 2022) report a momentum effect
                across coins using past returns over one to four weeks.
              </p>
              <p>
                That research gives context for why Top Cryptos looks at windows
                of days to weeks. It does not validate Top Cryptos scores as
                forecasts.
              </p>
              <ul className="list-disc space-y-1 pl-6">
                {papers.map(({ name, url }) => (
                  <li key={url}>
                    <a href={url}>{name}</a>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="limits">
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  The Daily and Hourly scores and Coin Outlook give no
                  predictions, probabilities, recommended holding periods or
                  buy or sell signals.
                </li>
                <li>
                  Breakouts lists breakout signals with entry, target, stop and
                  30-day exit references for research only. The exit policy
                  has yet to be validated on Coinbase or Kraken.
                </li>
                <li>
                  Coin Outlook, opened from a coin row, shows Past outcomes:
                  what happened after similar past situations. It describes
                  history and does not recommend an action.
                </li>
                <li>
                  Scores can change as new observations arrive. A coin at the
                  top today can fall off tomorrow.
                </li>
              </ul>
            </Section>

            <Section id="faq">
              <div className="space-y-5">
                {faq.map(({ q, a }) => (
                  <div key={q}>
                    <h3 className="font-semibold">{q}</h3>
                    <p className="mt-1.5">{a}</p>
                  </div>
                ))}
              </div>
            </Section>

            <p className="border-t border-border/70 pt-5 text-sm text-muted-foreground">
              Top Cryptos describes past price data. It is not investment advice
              and does not forecast returns.
            </p>
          </div>
        </article>
      </main>
    </>
  )
}
