import { CAFE_INFO } from '~/data/cafe'

export interface PageSeoOptions {
  title: string
  description: string
  path: string
  image?: string
  noIndex?: boolean
  keywords?: string[]
  breadcrumbs?: Array<{ name: string; path: string }>
  extraJsonLd?: Record<string, unknown>
}

export const usePageSeo = (options: PageSeoOptions) => {
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || 'https://www.teddyscrepes.ae').replace(/\/+$/, '')
  const canonicalUrl = `${siteUrl}${options.path.startsWith('/') ? options.path : `/${options.path}`}`
  const ogImage = options.image
    ? options.image.startsWith('http')
      ? options.image
      : `${siteUrl}${options.image}`
    : `${siteUrl}/images/home-hero.jpeg`

  const robots = options.noIndex ? 'noindex, nofollow' : 'index, follow'

  useServerSeoMeta({
    title: options.title,
    description: options.description,
    robots,
    ogTitle: options.title,
    ogDescription: options.description,
    ogImage,
    ogUrl: canonicalUrl,
    ogType: 'website',
    ogSiteName: CAFE_INFO.name,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: ogImage,
    ...(options.keywords?.length ? { keywords: options.keywords.join(', ') } : {})
  })

  useSeoMeta({
    title: options.title,
    description: options.description,
    robots,
    ogTitle: options.title,
    ogDescription: options.description,
    ogImage,
    ogUrl: canonicalUrl
  })

  const jsonLdScripts: Array<{ type: string; innerHTML: string }> = []

  if (options.breadcrumbs?.length) {
    jsonLdScripts.push({
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: options.breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${siteUrl}${b.path}`
        }))
      })
    })
  }

  if (options.extraJsonLd) {
    jsonLdScripts.push({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(options.extraJsonLd)
    })
  }

  const metaTags: Array<{ name: string; content: string }> = []
  if (config.public.gscVerification) {
    metaTags.push({
      name: 'google-site-verification',
      content: config.public.gscVerification
    })
  }

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }],
    meta: metaTags,
    script: [
      ...jsonLdScripts,
      ...(config.public.gaId
        ? [
            {
              src: `https://www.googletagmanager.com/gtag/js?id=${config.public.gaId}`,
              async: true
            },
            {
              innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${config.public.gaId}');`
            }
          ]
        : [])
    ]
  })
}
