<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Equivalent of Hugo's built-in `figure` shortcode.
defineProps<{ src: string, title?: string, alt?: string, caption?: string }>()
</script>

<template>
  <figure>
    <img :src="src" :alt="alt ?? title ?? ''">
    <figcaption v-if="title || caption">{{ caption ?? title }}</figcaption>
  </figure>
</template>
