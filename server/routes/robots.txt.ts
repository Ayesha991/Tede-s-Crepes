export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || 'https://www.teddyscrepes.ae').replace(/\/+$/, '')

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /favourites',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`
  ].join('\n')

  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return body
})
