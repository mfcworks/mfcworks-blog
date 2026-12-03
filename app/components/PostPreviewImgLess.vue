<script setup lang="ts">
defineProps<{ item: any }>()
const localePath = useLocalePath()
</script>

<template>
  <div class="col-xl-4 col-lg-4 col-md-6 col-sm-6 mb-4">
    <div class="card h-100 single-post-card shadow-effect bg-faded-light border rounded-4">
      <NuxtLink :to="localePath(item.path)" :aria-label="`Link to ${item.title}`">
        <div class="card-body">
          <h3 class="fw-medium post-title">{{ item.title }}</h3>
        <h3 v-if="item.subtitle" class="post-subtitle">{{ item.subtitle }}</h3>
          <p class="post-meta"><PostMetaInline :item="item" /></p>
          <div class="post-entry">
            {{ item.description }}
          </div>
          <div class="read-more-section">
            <p><span class="small text-muted text-decoration-none">{{ $t('readMore') }} <i class="bi bi-arrow-right" /></span></p>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
