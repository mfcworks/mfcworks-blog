<script setup lang="ts">
const config = useAppConfig()
const pageSize = (config.pagination as any).pagerSize ?? 9
const page = ref(1)
const { data: posts } = await useAsyncData('posts-list', () =>
  queryCollection('posts').where('draft', '=', false).order('date', 'DESC').all())
const totalPages = computed(() => Math.max(1, Math.ceil((posts.value?.length ?? 0) / pageSize)))
const paged = computed(() => (posts.value ?? []).slice((page.value - 1) * pageSize, page.value * pageSize))
useLightbiSeo({ title: 'Blog' })
</script>

<template>
  <PageHeader title="Blog" section="posts" centered />
  <div class="container" role="main">
    <div class="row">
      <div class="col-md-12">
        <div class="row">
          <PostPreviewCard v-for="post in paged" :key="post.path" :item="post" />
        </div>
      </div>
    </div>
  </div>
  <Pagination :page="page" :total-pages="totalPages" @change="page = $event" />
</template>
