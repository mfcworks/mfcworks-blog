<script setup lang="ts">
const route = useRoute()
const { locale } = useI18n()
const { data: page } = await useAsyncData('page-about', () =>
  queryCollection('pages').path(contentPath(route.path, locale.value)).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
useLightbiSeo({ title: page.value.title, description: page.value.description })
</script>

<template>
  <PageHeader :title="page!.title" :subtitle="page!.subtitle" section="about" centered />
  <div class="container">
    <div class="about-section">
      <div class="row justify-content-center">
        <div class="col-sm-12 col-md-10 col-lg-8">
          <ContentRenderer v-if="page" :value="page" />
        </div>
      </div>
    </div>
  </div>
</template>
