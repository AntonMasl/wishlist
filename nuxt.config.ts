// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui'],
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' }, // сайт на русском языке
      link: [{
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      }], // подключение иконки
    },
  },
  css: ['~/assets/css/main.css'], // ~ значит папка app
  compatibilityDate: '2025-07-15',
  eslint: {
    config: { stylistic: true },
  },
})
