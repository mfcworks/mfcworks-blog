<script setup lang="ts">
// Port of single.html's Disqus block. Rendered only when the site
// enables comments (params.comments) AND a shortname is configured;
// with delayDisqus the embed script loads on button click, as in Hugo.
const props = defineProps<{ item: any }>()
const config = useAppConfig()
const params = (config.params ?? {}) as any
const loaded = ref(false)

function load() {
  if (loaded.value) return
  loaded.value = true
  const w = window as any
  w.disqus_config = function (this: any) {
    this.page.url = `${config.baseURL.replace(/\/$/, '')}${props.item.path}/`
    this.page.identifier = props.item.path
  }
  const s = document.createElement('script')
  s.src = `https://${params.disqusShortname}.disqus.com/embed.js`
  s.setAttribute('data-timestamp', String(Date.now()))
  document.body.appendChild(s)
}

onMounted(() => {
  if (params.delayDisqus === false) load()
})
</script>

<template>
  <div class="disqus-comments container mt-4">
    <button v-if="!loaded" type="button" class="btn btn-outline-primary" @click="load">
      {{ $t('show') }} {{ $t('comments') }}
    </button>
    <div id="disqus_thread" />
  </div>
</template>
