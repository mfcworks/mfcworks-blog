<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  subtitle?: string
  section?: string
  item?: any
  centered?: boolean
  tagHeading?: boolean
}>(), { centered: false, tagHeading: false })
const config = useAppConfig()
const localePath = useLocalePath()
const params = config.params as any
</script>

<template>
  <header class="header-section">
    <div class="intro-header no-img mt-10 pb-2">
      <div class="container">
        <div class="row">
          <div v-if="!centered" class="col-sm-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <div v-if="section" class="post-breadcrumb text-muted mb-2">
              <NuxtLink :to="localePath(`/${section}/`)">&larr; {{ section }}</NuxtLink>
            </div>
            <div class="content-heading">
              <h1 class="fw-medium lh-1">{{ title }}</h1>
            </div>
            <p v-if="subtitle" class="content-subheading text-muted mt-1 mb-0">{{ subtitle }}</p>
            <PostMeta v-if="item" :item="item" />
          </div>

          <div v-else class="col-sm-12 col-md-12 col-lg-12 col-xl-12 text-center">
            <div v-if="tagHeading" :class="`${section ?? 'tags'}-heading`">
              <h1 class="fw-medium lh-1">#{{ title }}</h1>
              <h4 class="tags-subheading fw-light mb-4">{{ params.tagSubtitle }}</h4>
            </div>
            <div v-else :class="`${section ?? 'page'}-heading`">
              <h1 class="fw-medium lh-1">{{ title }}</h1>
              <h4 v-if="subtitle" :class="`${section ?? 'page'}-subheading fw-light mb-4`">{{ subtitle }}</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
