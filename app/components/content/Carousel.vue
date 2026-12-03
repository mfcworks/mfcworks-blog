<script setup lang="ts">
const localePath = useLocalePath()
defineOptions({ inheritAttrs: false })
// Port of lightbi/layouts/shortcodes/carousel.html:
// Bootstrap carousel of posts whose frontmatter sets `featured: true`.
const { data: featured } = await useAsyncData('carousel-featured', () =>
  queryCollection('posts').where('featured', '=', true).order('date', 'DESC').all())
</script>

<template>
  <div v-if="featured?.length" class="col-md-12 mb-3">
    <div class="shadow-effect">
      <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div v-for="(post, index) in featured" :key="post.path"
            class="carousel-item" :class="{ active: index === 0 }">
            <div class="card">
              <div class="row">
                <NuxtLink :to="post.path">
                  <div class="col-md-8 feature-image">
                    <div class="carousel-caption d-md-block">
                      <span class="badge rounded-pill bg-dark">Featured</span>
                    </div>
                    <img :src="post.image" :alt="post.title">
                  </div>
                </NuxtLink>
                <div class="col-md-4">
                  <div class="card-body">
                    <h3 class="card-title">{{ post.title }}</h3>
                    <p class="card-text">{{ post.description }}</p>
                    <p class="card-text">
                      <small class="text-muted">
                        <NuxtLink class="post-read-more" :to="localePath(post.path)">{{ $t('readMore') }}</NuxtLink>
                      </small>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true" />
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true" />
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  </div>
</template>
