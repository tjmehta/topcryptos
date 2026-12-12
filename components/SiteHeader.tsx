import Link from 'next/link'
import type { NextRouter } from 'next/router'

import { cn } from '@/lib/utils'

const tabs = [
  { href: '/', label: 'Daily' },
  { href: '/hourly', label: 'Hourly' },
  { href: '/breakouts', label: 'Breakouts' },
] as const

export function SiteHeader({
  current,
  query,
}: {
  current?: (typeof tabs)[number]['href']
  query?: NextRouter['query']
}) {
  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b border-border/60 backdrop-blur-md',
        current === '/breakouts' ? 'bg-background/90' : 'bg-background/80',
      )}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span aria-hidden className="text-lg leading-none">
            🔥
          </span>
          <span className="font-display truncate text-xl leading-none tracking-tight sm:text-2xl">
            Top Cryptos
          </span>
        </Link>
        <nav
          aria-label="Ranking window"
          className="flex shrink-0 items-center rounded-full border border-border/70 bg-secondary/50 p-0.5 text-xs"
        >
          {tabs.map(({ href, label }) => (
            <Link
              key={href}
              href={query ? { pathname: href, query } : href}
              aria-current={current === href ? 'page' : undefined}
              className={cn(
                'inline-flex min-h-11 items-center rounded-full px-2 font-medium transition-colors sm:min-h-8 sm:px-3',
                current === href
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
