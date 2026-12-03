<script setup lang="ts">
const props = defineProps<{ item: any, url: string }>()
const config = useAppConfig()
const author = config.author as any
const title = computed(() => props.item?.title ?? '')
const links = computed(() => [
  { name: 'Facebook', icon: 'bi bi-facebook', href: `//www.facebook.com/sharer/sharer.php?u=${props.url}` },
  { name: 'Twitter', icon: 'bi bi-twitter-x', href: `//twitter.com/share?url=${props.url}&text=${encodeURIComponent(title.value)}&via=${author?.twitter ?? ''}` },
  { name: 'LinkedIn', icon: 'bi bi-linkedin', href: `https://www.linkedin.com/shareArticle?mini=true&url=${props.url}&title=${encodeURIComponent(title.value)}` },
  { name: 'Reddit', icon: 'bi bi-reddit', href: `https://reddit.com/submit?url=${props.url}&title=${encodeURIComponent(title.value)}` },
  { name: 'WhatsApp', icon: 'bi bi-whatsapp', href: `https://wa.me/?text=${encodeURIComponent(title.value + ' ' + props.url)}` },
  { name: 'Telegram', icon: 'bi bi-telegram', href: `https://t.me/share/url?url=${props.url}&text=${encodeURIComponent(title.value)}` },
])
</script>

<template>
  <div class="card justify-content-center mt-4 border rounded-4">
    <div class="card-body">
      <div class="col-md-12 d-flex align-items-center mb-2">
        <i class="bi bi-chat-text me-2" />
        <p class="fw-medium mb-0">What are your thoughts on this post?</p>
      </div>
      <div class="col-md-12 mb-3">
        <p class="mb-0 text-muted">
          I'd love to hear from you! Feel free to use the share buttons below if you enjoyed this post.
        </p>
      </div>
      <div class="col-md-12">
        <div class="share-box">
          <ul class="share d-flex list-unstyled mb-0">
            <li v-for="link in links" :key="link.name">
              <a :href="link.href" target="_blank" rel="noopener noreferrer" :title="`Share on ${link.name}`">
                <i :class="link.icon" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
