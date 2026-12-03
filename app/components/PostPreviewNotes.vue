<script setup lang="ts">
defineProps<{ item: any }>()
const localePath = useLocalePath()
</script>

<template>
  <div class="col-sm-12 col-md-12 col-lg-10 col-xl-10 mx-auto">
    <div class="card mb-4 shadow-effect note-card border rounded-4">
      <div class="card-body p-4">
        <div class="row align-items-center mb-2">
          <div class="col-md-10">
            <h3 class="fw-medium text-dark-emphasis mb-2">{{ item.title }}</h3>
            <h5 v-if="item.subtitle" class="text-muted fst-italic">{{ item.subtitle }}</h5>
          </div>
        </div>

        <p class="post-meta text-muted small">
          <PostMetaInline :item="item" />
        </p>

        <div class="blog-post">
          <ContentRenderer :value="item" />
        </div>
      </div>

      <div class="card-footer text-secondary d-flex justify-content-between align-items-center px-4 py-3 rounded-bottom-4">
        <div class="blog-tags flex-grow-1 small">
          <i class="bi bi-tags-fill text-success" />
          <NuxtLink v-for="tag in (item.tags ?? [])" :key="tag" :to="localePath(`/tags/${urlize(tag)}/`)"
            class="tag-pill text-decoration-none rounded-4 me-1">{{ tag }}</NuxtLink>
        </div>
        <div class="small">
          <NuxtLink :to="localePath(item.path)" class="tag-pill text-decoration-none rounded-4 me-1 small">Link</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
