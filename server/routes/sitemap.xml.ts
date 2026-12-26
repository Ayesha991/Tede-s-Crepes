import { MENU_CATEGORIES } from '~/data/cafe'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || 'https://www.teddyscrepes.ae').replace(/\/+$/, '')
  const now = new Date().toISOString().split('T')[0]

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/menu', priority: '0.9', changefreq: 'weekly' },
    { path: '/contact', priority: '0.7', changefreq: 'monthly' }
  ]

  const categoryRoutes = MENU_CATEGORIES.map((cat) => ({
    path: `/menu?category=${encodeURIComponent(cat)}`,
    priority: '0.8',
    changefreq: 'weekly'
  }))

  const urls = [...staticRoutes, ...categoryRoutes]
    .map(
      (r) => `  <url>
    <loc>${siteUrl}${r.path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
