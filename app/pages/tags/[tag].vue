<script setup lang="ts">
const route = useRoute()
const tagParam = String(route.params.tag)
const { data: posts } = await useAsyncData('tag-posts-' + tagParam, () =>
  queryCollection('posts').where('draft', '=', false).order('date', 'DESC').all())
const { data: notes } = await useAsyncData('tag-notes-' + tagParam, () =>
  queryCollection('notes').where('draft', '=', false).order('date', 'DESC').all())
const items = computed(() =>
  [...(posts.value ?? []), ...(notes.value ?? [])]
    .filter((item: any) => (item.tags ?? []).some((t: string) => urlize(t) === tagParam)))
const displayName = computed(() => items.value[0]?.tags?.find((t: string) => urlize(t) === tagParam) ?? tagParam)
useLightbiSeo({ title: `Overview of all pages with the tag #${displayName.value}` })
</script>

<template>
  <PageHeader :title="displayName" section="tags" centered tag-heading />
  <div class="container" role="main">
    <div class="row">
      <div class="col-md-12">
        <div class="row">
          <PostPreviewCard v-for="item in items" :key="item.path" :item="item" />
        </div>
      </div>
    </div>
  </div>
</template>
