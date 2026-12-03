<script setup lang="ts">
// Port of lightbi/layouts/_default/baseof.html:
// head links/scripts that Hugo's head.html emitted are declared here,
// nav and footer wrap every page. Page-specific headers are rendered
// by each page through <PageHeader> (Nuxt layouts receive no page context).
useHead({
  link: [
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon/favicon-16x16.png' },
    { rel: 'stylesheet', href: '/vendor/bootstrap/css/bootstrap.min.css' },
    { rel: 'stylesheet', href: '/vendor/glightbox/css/glightbox.min.css' },
    { rel: 'alternate', type: 'application/rss+xml', title: 'Lightbi', href: '/index.xml' },
  ],
  script: [
    // Loaded without defer, as in Hugo's head.html, so the theme is
    // applied before first paint (lightbi/static/js/dark-mode.js).
    { src: '/js/dark-mode.js' },
    { src: '/vendor/bootstrap/js/bootstrap.bundle.min.js', defer: true },
    { src: '/vendor/glightbox/js/glightbox.min.js', defer: true },
  ],
})
</script>

<template>
  <SiteNav />
  <slot />
  <SiteFooter />
</template>
