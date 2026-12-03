<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of the columns/column/endcolumns shortcodes:
// splitbox with a left and a right column (MDC named slots #left / #right).
</script>

<template>
  <div class="splitbox">
    <div class="left">
      <slot name="left" />
    </div>
    <div class="right">
      <slot name="right" />
    </div>
  </div>
</template>
