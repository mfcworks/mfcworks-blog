<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of lightbi/layouts/shortcodes/details.html (HTML5 details element).
defineProps<{ summary: string }>()
</script>

<template>
  <details>
    <summary>{{ summary }}</summary>
    <div class="card card-body">
      <slot />
    </div>
  </details>
</template>
