<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of Hugo's built-in `gist` shortcode: embeds the gist script,
// which replaces itself with the rendered gist.
const props = defineProps<{ user: string, id: string }>()
const container = ref<HTMLElement | null>(null)
onMounted(() => {
  if (!container.value) return
  const script = document.createElement('script')
  script.src = `https://gist.github.com/${props.user}/${props.id}.js`
  script.async = true
  container.value.appendChild(script)
})
</script>

<template>
  <div ref="container" class="gist-embed" />
</template>
