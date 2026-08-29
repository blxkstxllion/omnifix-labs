import { Helmet } from 'react-helmet-async'

interface SeoProps {
  title: string
  description: string
  path: string
  type?: 'website' | 'article' | 'product'
}

const SITE_NAME = 'Omni Fix Labs'
const SITE_URL = 'https://omnifixlabs.com'

/** Per-page SEO: unique title, meta description, canonical URL, Open Graph + Twitter card (spec §39). */
export function Seo({ title, description, path, type = 'website' }: SeoProps) {
  const fullTitle = title === SITE_NAME ? title : `${title} — ${SITE_NAME}`
  const canonical = `${SITE_URL}${path}`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
