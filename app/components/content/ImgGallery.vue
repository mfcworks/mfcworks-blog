<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of lightbi/layouts/shortcodes/img_gallery.html:
// masonry gallery of every image in a folder, GLightbox on click.
// Hugo used resources.Match on assets; here the folder listing comes
// from app/assets/img-manifest.json (regenerate with
// scripts/generate-img-manifest.mjs after adding images).
import manifest from '~/assets/img-manifest.json'
const props = defineProps<{ folder: string }>()
const images = computed(() => {
  const prefix = '/' + props.folder.replace(/^\/+|\/+$/g, '') + '/'
  return (manifest as string[]).filter((p) => p.startsWith(prefix))
})
function name(path: string) {
  return path.split('/').pop() ?? path
}
</script>

<template>
  <div class="container">
    <div class="img-gallery">
      <a v-for="img in images" :key="img" :href="img" class="glightbox gallery-item">
        <span class="gallery-zoom">
          <img :src="img" :alt="name(img)" class="img-fluid">
        </span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.img-gallery { column-count: 3; column-gap: 16px; }
.gallery-item { display: inline-block; width: 100%; margin-bottom: 16px; break-inside: avoid; border-radius: 8px; overflow: hidden; background: #f4f4f4; outline: none; }
.gallery-item:focus-visible { outline: 2px solid rgba(0, 0, 0, 0.3); outline-offset: 2px; }
.gallery-zoom { display: block; overflow: hidden; border-radius: 8px; }
.img-gallery img { display: block; width: 100%; height: auto; animation: fadeIn 0.5s ease forwards; transition: transform 0.25s ease; }
.gallery-zoom img { transform: scale(1.03); }
@keyframes fadeIn { to { opacity: 1; } }
@media (max-width: 768px) { .img-gallery { column-count: 2; column-gap: 12px; } .gallery-item { margin-bottom: 12px; } }
@media (max-width: 576px) { .img-gallery { column-count: 1; } }
</style>
