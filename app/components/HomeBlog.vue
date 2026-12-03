<script setup lang="ts">
const props = defineProps<{ posts: any[] }>()
const config = useAppConfig()
const pageSize = (config.pagination as any).pagerSize ?? 9
const page = ref(1)
const totalPages = computed(() => Math.max(1, Math.ceil(props.posts.length / pageSize)))
const paged = computed(() => props.posts.slice((page.value - 1) * pageSize, page.value * pageSize))
</script>

<template>
  <div class="intro-header no-img" />
  <div class="container" role="main">
    <div class="row">
      <PostPreviewCard v-for="post in paged" :key="post.path" :item="post" />
    </div>
  </div>
  <Pagination :page="page" :total-pages="totalPages" @change="page = $event" />
</template>
