// Initialise GLightbox for .glightbox elements (img_gallery shortcode),
// re-scanning after each client-side navigation.
export default defineNuxtPlugin((nuxtApp) => {
  function init() {
    const w = window as any
    if (w.GLightbox) {
      w.__lbLightbox?.destroy?.()
      w.__lbLightbox = w.GLightbox({ selector: '.glightbox', scrollLock: false, openEffect: 'fade' })
    }
  }
  nuxtApp.hook('page:finish', () => setTimeout(init, 50))
})
