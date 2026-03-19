import { Helmet } from 'react-helmet-async'
import { seoConfig } from '@/data/seoConfig'

interface SEOHeadProps {
  page: string
  title?: string
  description?: string
}

export function SEOHead({ page, title, description }: SEOHeadProps) {
  const config = seoConfig[page]
  if (!config) return null

  const pageTitle = title || config.title
  const pageDesc = description || config.description

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <link rel="canonical" href={config.canonical} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:url" content={config.canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="VJSmart Home Automation" />
      {config.ogImage && <meta property="og:image" content={config.ogImage} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      {config.jsonLd?.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
