<script setup lang="ts">
defineOptions({ inheritAttrs: false })
// Port of lightbi/layouts/shortcodes/bs_img_card.html.
defineProps<{ title?: string, link?: string, descr?: string, img?: string, alt?: string }>()
</script>

<template>
  <div class="col-xl-4 col-lg-4 col-md-4 col-sm-6 mb-4">
    <a :href="link" aria-label="Link to the blog">
      <img v-if="img" :src="img" class="card-img-top" :alt="alt ?? ''">
      <div class="card h-100 bg-faded-light">
        <div class="card-body">
          <a v-if="title" :href="link" class="fs-6 color-cgreen">
            <h4 class="card-title m-0">{{ title }}</h4>
          </a>
          <p v-if="descr" class="fs-6 p-01">{{ descr }}</p>
        </div>
      </div>
    </a>
  </div>
</template>
