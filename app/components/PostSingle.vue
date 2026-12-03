<script setup lang="ts">
const props = defineProps<{ item: any, section: string, prev: any, next: any, related: any[] }>()
const config = useAppConfig()
const localePath = useLocalePath()
const params = config.params as any
const showToc = computed(() =>
  params.toc !== false && (props.item?.body?.toc?.links?.length ?? 0) > 0,
)
const colClass = computed(() => showToc.value ? 'col-lg-8 offset-lg-1' : 'col-lg-8 offset-lg-2')
const fullUrl = computed(() => ((config.baseURL as string).replace(/\/$/, '')) + props.item.path)
</script>

<template>
  <PageHeader :title="item.title" :subtitle="item.subtitle" :section="section" :item="item" />
  <div class="container" role="main">
    <div class="row">
      <div v-if="params.showPostImage && !params.hidePostImage" :class="`${colClass} col-md-10 offset-md-1`">
        <div class="card-image card-image-blog p-0">
          <img v-if="item.image" :src="item.image" :alt="item.title" class="card-img-bottom rounded img-fluid lazyload">
          <video v-if="item.video" loop autoplay muted playsinline class="img-title">
            <source :src="item.video">
          </video>
        </div>
      </div>

      <div :class="`${colClass} col-md-10 offset-md-1 pt-4`">
        <article role="main" class="blog-post">
          <ContentRenderer :value="item" />
        </article>
      </div>

      <div v-if="showToc" class="col-lg-3 pt-4 d-none d-lg-block">
        <TocSidebar :links="item.body.toc.links" />
      </div>
    </div>

    <div class="row">
      <div :class="`col-lg-8 ${showToc ? 'offset-lg-1' : 'offset-lg-2'} col-md-10 offset-md-1 pt-2`">
        <div v-if="item.tags?.length" class="blog-tags">
          <i class="bi bi-tags-fill me-1" />
          <NuxtLink v-for="tag in item.tags" :key="tag" :to="localePath(`/tags/${urlize(tag)}/`)"
            class="tag-pill text-decoration-none me-1 rounded-4">{{ tag }}</NuxtLink>
        </div>
      </div>

      <div :class="`col-lg-8 ${showToc ? 'offset-lg-1' : 'offset-lg-2'} col-md-10 offset-md-1 pt-4`">
        <section v-if="params.socialShare" id="social-share">
          <ShareLinks :item="item" :url="fullUrl" />
        </section>
      </div>

      <div :class="`col-lg-8 ${showToc ? 'offset-lg-1' : 'offset-lg-2'} col-md-12 offset-md-1 pt-4`">
        <ul class="list-group list-group-horizontal border-0 bg-transparent p-0">
          <li v-if="prev" class="list-group-item border-0 bg-transparent p-0">
            <NuxtLink class="nav-post-btn" :to="localePath(prev.path)" :title="prev.title">&larr; {{ $t('previousPost') }}</NuxtLink>
          </li>
          <li v-if="next" class="list-group-item ms-auto border-0 bg-transparent p-0">
            <NuxtLink class="nav-post-btn" :to="localePath(next.path)" :title="next.title">{{ $t('nextPost') }} &rarr;</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <div v-if="params.showRelatedPosts && related.length" class="container">
    <div class="row">
      <div class="col-lg-12 col-md-12 mt-3">
        <h3>{{ $t('readMore') }}</h3>
        <hr>
      </div>
      <PostPreviewCard v-for="rel in related" :key="rel.path" :item="rel" />
    </div>
  </div>

  <DisqusComments
    v-if="params.comments && params.disqusShortname && item.comments !== false"
    :item="item"
  />
</template>
