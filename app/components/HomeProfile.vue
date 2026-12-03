<script setup lang="ts">
defineProps<{ posts: any[], notes: any[] }>()
const config = useAppConfig()
const localePath = useLocalePath()
const params = config.params as any
</script>

<template>
  <section>
    <div class="container" role="main">
      <div class="row intro-header mt-10 pb-5">
        <div class="col-sm-12 col-md-8 col-lg-8">
          <h2>{{ params.profileWelcomeHeading }}</h2>
          <p>{{ params.profileWelcomeSubHeading }}</p>
          <p>{{ params.profileShortbio }}</p>
          <p>{{ params.profileExploreText }}</p>
          <NuxtLink :to="localePath('/about/')">
            <button type="button" class="btn btn-success bg-cgreen mt-2">Explore</button>
          </NuxtLink>
        </div>
        <div class="col-sm-12 col-md-4 col-lg-4">
          <img loading="lazy" :src="`/${params.profilePhoto}`" alt="Image of Author"
            class="img-fluid avatar pt-2" style="max-width: 250px;">
        </div>
      </div>
    </div>
  </section>

  <section class="section-primary-bg">
    <div class="container">
      <div class="row mt-5">
        <div class="col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-4">
          <h2 class="fw-medium">Essays</h2>
          <p class="mt-0">A curated mix of technical essays and daily learnings.</p>
        </div>
      </div>
      <div class="row">
        <div class="col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-4">
          <div class="row">
            <PostPreviewCard v-for="post in posts.slice(0, 3)" :key="post.path" :item="post" />
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-4">
          <div class="row">
            <div class="col-sm-12 col-md-12 col-lg-6 col-xl-6 mb-4">
              <NuxtLink :to="localePath('/posts/')" class="link-underline position-relative d-inline-block">
                Browse all <i class="bi bi-arrow-right" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section v-if="notes.length" class="notes-section">
    <div class="container">
      <div class="row">
        <div class="col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-4 mt-4">
          <h2 class="fw-medium">Notes</h2>
          <p class="mt-0">A personal mix of poetry, reading notes, social media fragments, and curious reflections.</p>
        </div>
      </div>
      <div class="row">
        <div class="col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-4">
          <div class="row">
            <PostPreviewImgLess v-for="note in notes.slice(0, 3)" :key="note.path" :item="note" />
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-4">
          <div class="row">
            <div class="col-sm-12 col-md-12 col-lg-6 col-xl-6 mb-4">
              <NuxtLink :to="localePath('/notes/')" class="link-underline position-relative d-inline-block">
                Browse all <i class="bi bi-arrow-right" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
