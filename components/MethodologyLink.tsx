import Link from 'next/link'

import { track } from '@/modules/analytics'
import { METHODOLOGY_PATH } from '@/modules/site'

export function MethodologyLink({ source }: { source: 'summary' | 'footer' }) {
  return (
    <Link
      href={METHODOLOGY_PATH}
      className="inline-block text-sm underline underline-offset-4 hover:text-foreground"
      onClick={() => track('open_methodology', { source })}
    >
      {source === 'summary' ? 'How these scores work' : 'How Top Cryptos ranks'}
    </Link>
  )
}
