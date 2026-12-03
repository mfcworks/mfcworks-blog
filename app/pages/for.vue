<script setup lang="ts">
const route = useRoute()
const { locale } = useI18n()
const { data: page } = await useAsyncData('page-for', () =>
  queryCollection('pages').path(contentPath(route.path, locale.value)).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
useLightbiSeo({ title: page.value.title, description: page.value.description })
</script>

<template>
  <div class="container pb-4 mt-5">
    <div class="row">
      <div class="col">
        <h5 class="fw-light lh-1">This website is dedicated:</h5>
      </div>
    </div>
  </div>
  <div class="container pb-4 mt-5 justify-content-center align-items-center mb-5">
    <div class="row">
      <div class="col">
        <h2 class="fw-light">
          <ContentRenderer v-if="page" :value="page" />
        </h2>
      </div>
    </div>
  </div>
</template>
