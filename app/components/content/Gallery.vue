<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of the hugo-easy-gallery `gallery` shortcode (dir mode):
// figures for every image in a directory, humanized file names as captions.
// Without a dir, renders the slot (figure shortcodes placed inside).
import manifest from '~/assets/img-manifest.json'
const props = defineProps<{ dir?: string }>()
const images = computed(() => {
  if (!props.dir) return []
  const prefix = '/' + props.dir.replace(/^\/+|\/+$/g, '') + '/'
  return (manifest as string[]).filter((p) => p.startsWith(prefix))
})
function caption(path: string) {
  const base = (path.split('/').pop() ?? '').replace(/\.[^.]+$/, '')
  return base.replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase())
}
</script>

<template>
  <div class="gallery caption-position-bottom caption-effect-slide hover-effect-zoom hover-transition" itemscope itemtype="http://schema.org/ImageGallery">
    <template v-if="dir">
      <div v-for="img in images" :key="img" class="box">
        <figure itemprop="associatedMedia" itemscope itemtype="http://schema.org/ImageObject">
          <div class="img" :style="`background-image: url('${img}');`">
            <img itemprop="thumbnail" :src="img" :alt="caption(img)">
          </div>
          <figcaption><p>{{ caption(img) }}</p></figcaption>
          <a :href="img" itemprop="contentUrl" />
        </figure>
      </div>
    </template>
    <slot v-else />
  </div>
</template>
