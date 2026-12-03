<script setup lang="ts">
// The Hugo collections layout lists the section's pages with top-image
// cards. This port lists the blog posts the same way, below the
// collections page content.
const route = useRoute()
const { locale } = useI18n()
const { data: page } = await useAsyncData('page-collections', () =>
  queryCollection('pages').path(contentPath(route.path, locale.value)).first())
const { data: posts } = await useAsyncData('collections-posts', () =>
  queryCollection('posts').where('draft', '=', false).order('date', 'DESC').all())
useLightbiSeo({ title: page.value?.title ?? 'Collections', description: page.value?.description })
</script>

<template>
  <PageHeader :title="page?.title ?? 'Collections'" :subtitle="page?.subtitle" section="collections" centered />
  <div class="container" role="main">
    <div class="row justify-content-md-center">
      <div v-if="page" class="well">
        <ContentRenderer :value="page" />
      </div>
      <PostPreviewTop v-for="post in posts ?? []" :key="post.path" :item="post" />
    </div>
  </div>
</template>
