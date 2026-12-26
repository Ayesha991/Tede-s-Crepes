// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/sanity'],
  sanity: {
    projectId: 'jb10rp3y',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: false
  },
  runtimeConfig: {
    smtpHost: process.env.SMTP_HOST || '',
    smtpPort: Number(process.env.SMTP_PORT || 465),
    smtpUser: process.env.SMTP_USER || 'hello@teddyscrepes.ae',
    smtpPass: process.env.SMTP_PASS || '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.teddyscrepes.ae',
      gaId: process.env.NUXT_PUBLIC_GA_ID || '',
      gscVerification: process.env.NUXT_PUBLIC_GSC_VERIFICATION || ''
    }
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: "Teddy’s Crepes — Specialty Coffee, Matcha & Crepes",
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Specialty coffee, artisanal viennoiserie, and seasonal all-day dining in a warm editorial setting.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap'
        }
      ]
    }
  }
})
