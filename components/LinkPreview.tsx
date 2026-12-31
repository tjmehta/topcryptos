import Head from 'next/head'
import { SHARE_IMAGE } from '@/modules/site'

/**
 * Tags for the card apps show when a page is shared. No og:url: apps that
 * honour it would open the bare route and drop the shared link's view state.
 */
export function LinkPreview({ title, description }: { title: string; description: string }) {
  return (
    <Head>
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Top Cryptos" />
      <meta property="og:image" content={SHARE_IMAGE.url} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content={String(SHARE_IMAGE.width)} />
      <meta property="og:image:height" content={String(SHARE_IMAGE.height)} />
      <meta property="og:image:alt" content={SHARE_IMAGE.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SHARE_IMAGE.url} />
      <meta name="twitter:image:alt" content={SHARE_IMAGE.alt} />
    </Head>
  )
}
