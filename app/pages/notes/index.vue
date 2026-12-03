<script setup lang="ts">
const config = useAppConfig()
const sections = config.sections as any
const pageSize = (config.pagination as any).pagerSize ?? 9
const page = ref(1)
const { data: notes } = await useAsyncData('notes-list', () =>
  queryCollection('notes').where('draft', '=', false).order('date', 'DESC').all())
const totalPages = computed(() => Math.max(1, Math.ceil((notes.value?.length ?? 0) / pageSize)))
const paged = computed(() => (notes.value ?? []).slice((page.value - 1) * pageSize, page.value * pageSize))
useLightbiSeo({ title: 'Notes' })
</script>

<template>
  <PageHeader :title="sections.notes.title" :subtitle="sections.notes.subtitle" section="notes" centered />
  <div class="container" role="main">
    <div class="row justify-content-md-center">
      <PostPreviewNotes v-for="note in paged" :key="note.path" :item="note" />
    </div>
  </div>
  <Pagination :page="page" :total-pages="totalPages" @change="page = $event" />
</template>
