// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
  ],
  runtimeConfig: {
    public: {
      // Mirrors app.config values for server routes (RSS / sitemap),
      // which cannot read app.config. Keep in sync with app/app.config.ts.
      siteUrl: 'https://lightbi-beta-demo.netlify.app',
      siteTitle: 'Lightbi',
      siteDescription: 'A simple hugo theme for personal blogging',
    },
  },
  nitro: {
    prerender: {
      routes: ['/index.xml', '/sitemap.xml'],
    },
  },
  i18n: {
    // UI strings ported from lightbi/i18n/*.yaml (all 20 languages).
    // Content itself stays in English, as in the Hugo example site.
    // Strategy keeps the default language (en) at the root so the
    // Phase 1/2 URLs are unchanged; other languages are prefixed.
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      {
            "code": "br",
            "name": "Português (Brasil)",
            "file": "br.json"
      },
      {
            "code": "de",
            "name": "Deutsch",
            "file": "de.json"
      },
      {
            "code": "dk",
            "name": "Dansk",
            "file": "dk.json"
      },
      {
            "code": "en",
            "name": "English",
            "file": "en.json"
      },
      {
            "code": "eo",
            "name": "Esperanto",
            "file": "eo.json"
      },
      {
            "code": "es",
            "name": "Español",
            "file": "es.json"
      },
      {
            "code": "fr",
            "name": "Français",
            "file": "fr.json"
      },
      {
            "code": "hr",
            "name": "Hrvatski",
            "file": "hr.json"
      },
      {
            "code": "it",
            "name": "Italiano",
            "file": "it.json"
      },
      {
            "code": "ja",
            "name": "日本語",
            "file": "ja.json"
      },
      {
            "code": "ko",
            "name": "한국어",
            "file": "ko.json"
      },
      {
            "code": "lmo",
            "name": "Lombard",
            "file": "lmo.json"
      },
      {
            "code": "ml",
            "name": "മലയാളം",
            "file": "ml.json"
      },
      {
            "code": "nb",
            "name": "Norsk bokmål",
            "file": "nb.json"
      },
      {
            "code": "nl",
            "name": "Nederlands",
            "file": "nl.json"
      },
      {
            "code": "pl",
            "name": "Polski",
            "file": "pl.json"
      },
      {
            "code": "ru",
            "name": "Русский",
            "file": "ru.json"
      },
      {
            "code": "tr",
            "name": "Türkçe",
            "file": "tr.json"
      },
      {
            "code": "zh-CN",
            "name": "简体中文",
            "file": "zh-CN.json"
      },
      {
            "code": "zh-TW",
            "name": "繁體中文",
            "file": "zh-TW.json"
      }
],
  },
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
