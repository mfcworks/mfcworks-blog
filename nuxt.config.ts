// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
  ],
  css: [
    '~/assets/css/bootstrap-icons.css',
    '~/assets/css/main.scss',
  ],
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  vite: {
    server: {
      // Dev server is viewed from ZALMAN's Chrome via this hostname
      allowedHosts: ['container1.local'],
    },
  },
})
