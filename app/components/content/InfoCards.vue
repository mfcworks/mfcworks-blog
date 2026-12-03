<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of lightbi/layouts/shortcodes/info_cards.html.
const props = defineProps<{ header?: string, role?: string, title?: string, content?: string }>()
const roleClass = computed(() => {
  switch (props.role) {
    case 'success': return 'alert alert-success'
    case 'warning': return 'alert alert-warning'
    case 'danger': return 'alert alert-danger'
    default: return 'info-card-bg'
  }
})
</script>

<template>
  <div :class="`card mb-3 p-0 mt-4 mb-4 ${roleClass}`">
    <div class="card-body">
      <h5 v-if="title" class="card-title mt-0">{{ title }}</h5>
      <p class="card-text text-body-secondary fs-6 mt-0">{{ content }}</p>
    </div>
  </div>
</template>
