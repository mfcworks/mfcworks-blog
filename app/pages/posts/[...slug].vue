<script setup lang="ts">
const route = useRoute()
const { locale } = useI18n()
const cpath = computed(() => contentPath(route.path, locale.value))
const config = useAppConfig()
const limit = (config.params as any).relatedContentLimit ?? 3
const { data: item } = await useAsyncData('post-' + route.path, () =>
  queryCollection('posts').path(cpath.value).first())
if (!item.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
const { data: siblings } = await useAsyncData('post-siblings', () =>
  queryCollection('posts').where('draft', '=', false).order('date', 'ASC').all())
const currentPath = cpath.value.replace(/\/$/, '')
const idx = computed(() => (siblings.value ?? []).findIndex((p: any) => p.path === currentPath))
const prev = computed(() => (idx.value > 0 ? siblings.value![idx.value - 1] : null))
const next = computed(() =>
  (siblings.value && idx.value >= 0 && idx.value < siblings.value.length - 1)
    ? siblings.value![idx.value + 1] : null)
const related = computed(() => {
  const tags: string[] = item.value?.tags ?? []
  if (!tags.length) return []
  return (siblings.value ?? [])
    .filter((p: any) => p.path !== currentPath && (p.tags ?? []).some((t: string) => tags.includes(t)))
    .slice(0, limit)
})
useLightbiSeo({
  title: item.value.title,
  description: item.value.description,
  image: item.value.image,
  type: 'article',
})
</script>

<template>
  <PostSingle v-if="item" :item="item" section="posts" :prev="prev" :next="next" :related="related" />
</template>
