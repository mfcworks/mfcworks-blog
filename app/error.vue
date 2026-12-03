<script setup lang="ts">
const props = defineProps<{ error: any }>()
const emojis = ['\\(o_o)/', '(o^^)o', '(˚Δ˚)b', '(^-^*)', '(≥o≤)', '(^_^)b', '(·_·)', '(>_<)', '(;-;)']
const emoji = ref('')
onMounted(() => {
  emoji.value = emojis[Math.floor(Math.random() * emojis.length)]
})
const localePath = useLocalePath()
useLightbiSeo({ title: 'Page not found' })
</script>

<template>
  <NuxtLayout>
    <div class="container" role="main">
      <div class="row">
        <div class="col-lg-8 offset-lg-2 col-md-10 offset-md-1 pt-5 text-center">
          <p id="error-emoji" class="display-1 fw-bold" style="color: var(--color-primary);">{{ emoji }}</p>
          <h1 class="fw-medium mb-3">404</h1>
          <p class="text-muted mb-4">{{ $t('pageNotFound') }}</p>
          <div class="d-flex justify-content-center gap-3 flex-wrap">
            <NuxtLink :to="localePath('/')" class="nav-post-btn">&larr; Home</NuxtLink>
            <NuxtLink :to="localePath('/tags/')" class="nav-post-btn">Browse tags</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>
