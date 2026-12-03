<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Equivalent of Hugo's built-in `youtube` shortcode (privacy-enhanced mode off, as in Hugo's default).
defineProps<{ id: string, title?: string }>()
</script>

<template>
  <div class="ratio ratio-16x9 my-3">
    <iframe :src="`https://www.youtube.com/embed/${id}`" :title="title ?? 'YouTube video'"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen loading="lazy" />
  </div>
</template>
