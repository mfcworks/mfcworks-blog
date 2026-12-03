<script setup lang="ts">
const config = useAppConfig()
const params = config.params as any
const { data: posts } = await useAsyncData('home-posts', () =>
  queryCollection('posts').where('draft', '=', false).order('date', 'DESC').all())
const { data: notes } = await useAsyncData('home-notes', () =>
  queryCollection('notes').where('draft', '=', false).order('date', 'DESC').all())
useLightbiSeo({})
</script>

<template>
  <HomeProfile v-if="params.homepageLayout === 'profile'" :posts="posts ?? []" :notes="notes ?? []" />
  <HomeBlog v-else :posts="posts ?? []" />
</template>
