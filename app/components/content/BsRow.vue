<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of the bs_row shortcode: opens a Bootstrap row that bs_img_card
// items sit in (closed by close_div in Hugo, the MDC block end here).
</script>

<template>
  <div class="row">
    <slot />
  </div>
</template>
