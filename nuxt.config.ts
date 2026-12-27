// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', 'nuxt-auth-utils'],
  devtools: { enabled: true },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'ru' }, // сайт на русском языке
      link: [{
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      }], // подключение иконки
    },
  },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    databaseUrl: 'file:local.db',
    session: {
      // секрет сессии задаётся через NUXT_APP_SECRET в .env
      maxAge: 60 * 60 * 24 * 7, // 7 дней живут куки
    },
    // NUXT_PUBLIC_SITE_URL
    public: {
      siteUrl: 'http://localhost:3000',
    },
  },
  // ~ значит папка app
  compatibilityDate: '2025-07-15',
  eslint: {
    config: { stylistic: true },
  },
})
