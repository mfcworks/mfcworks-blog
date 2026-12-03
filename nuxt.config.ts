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
  content: {
    build: {
      markdown: {
        // Highlight policy (Step 19 decision): use Nuxt Content's built-in
        // Shiki instead of the Hugo original's Highlight.js. Dual theme is
        // switched by the [data-theme="dark"] CSS in custom.scss.
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
        },
      },
    },
  },
  compatibilityDate: '2024-04-03',
  vite: {
    server: {
      // Dev server is viewed from ZALMAN's Chrome via this hostname
      allowedHosts: ['container1.local'],
    },
  },
})
