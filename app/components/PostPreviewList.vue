<script setup lang="ts">
defineProps<{ item: any }>()
const localePath = useLocalePath()
</script>

<template>
  <div class="col-sm-12 col-md-12 col-lg-10 col-xl-10 mb-4">
    <NuxtLink :to="localePath(item.path)" :aria-label="`Link to ${item.title}`">
      <div class="card h-100 single-post-card shadow-effect bg-faded-light border rounded-4">
        <div class="card-body">
          <h4 class="fw-medium post-title">{{ item.title }}</h4>
          <h5 v-if="item.subtitle" class="post-subtitle text-muted fw-light">{{ item.subtitle }}</h5>
          <p class="post-meta"><PostMetaInline :item="item" /></p>
          <div class="post-entry">
          {{ item.description }}
        </div>
          <div class="read-more-section">
          <p class="small text-muted text-decoration-none">{{ $t('readMore') }} <i class="bi bi-arrow-right" /></p>
        </div>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>
