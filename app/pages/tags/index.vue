<script setup lang="ts">
const { data: posts } = await useAsyncData('tags-posts', () =>
  queryCollection('posts').where('draft', '=', false).all())
const { data: notes } = await useAsyncData('tags-notes', () =>
  queryCollection('notes').where('draft', '=', false).all())
const tags = computed(() => {
  const map = new Map<string, any[]>()
  for (const item of [...(posts.value ?? []), ...(notes.value ?? [])]) {
    for (const tag of (item.tags ?? [])) {
      if (!map.has(tag)) map.set(tag, [])
      map.get(tag)!.push(item)
    }
  }
  return [...map.entries()]
    .map(([name, pages]) => ({ name, pages, count: pages.length }))
    .sort((a, b) => b.count - a.count)
})
const localePath = useLocalePath()
useLightbiSeo({ title: 'Tags' })
</script>

<template>
  <PageHeader title="Tags" section="tags" centered />
  <div class="container" role="main">
    <div class="col-lg-8 offset-lg-2 col-md-10 offset-md-1">
      <article class="post-preview">
        <div id="accordion" class="accordion">
          <div v-for="tag in tags" :key="tag.name" class="accordion-item">
            <h2 class="accordion-header">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                :data-bs-target="`#collapse-${urlize(tag.name)}`">
                <h4 class="accordion-header ms-2">
                  {{ tag.name }}
                  <span class="badge rounded-pill text-bg-light position-absolute text-end">{{ tag.count }}</span>
                </h4>
              </button>
            </h2>
            <div :id="`collapse-${urlize(tag.name)}`" class="accordion-collapse collapse">
              <div class="accordion-body">
                <NuxtLink :to="localePath(`/tags/${urlize(tag.name)}/`)" class="post-title list-group-item view-all">View all</NuxtLink>
                <div class="list-group">
                  <NuxtLink v-for="item in tag.pages" :key="item.path" :to="localePath(item.path)" class="list-group-item">
                    {{ item.title }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
