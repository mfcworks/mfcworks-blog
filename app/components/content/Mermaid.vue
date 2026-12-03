<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of lightbi/layouts/shortcodes/mermaid.html. The original loads
// js/mermaid.js (not shipped in the theme repo), so this port loads
// mermaid from CDN on demand and renders the diagram from the slot text.
const props = withDefaults(defineProps<{ align?: string }>(), { align: 'center' })
const el = ref<HTMLElement | null>(null)
onMounted(async () => {
  if (!el.value) return
  const code = el.value.textContent?.trim() ?? ''
  if (!code) return
  const w = window as any
  if (!w.mermaid) {
    await new Promise<void>((resolve, reject) => {
      const s = document.createElement('script')
      s.src = 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js'
      s.onload = () => resolve()
      s.onerror = () => reject(new Error('mermaid failed to load'))
      document.head.appendChild(s)
    })
  }
  w.mermaid.initialize({ startOnLoad: false })
  const { svg } = await w.mermaid.render(`mermaid-${Math.random().toString(36).slice(2, 9)}`, code)
  el.value.innerHTML = svg
})
</script>

<template>
  <div ref="el" class="mermaid" :align="align">
    <slot />
  </div>
</template>
