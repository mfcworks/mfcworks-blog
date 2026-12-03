<script setup lang="ts">
const config = useAppConfig()
const localePath = useLocalePath()
const params = config.params as any
const author = config.author as any
const year = new Date().getFullYear()

function socialUrl(icon: any): string | null {
  const value = author?.[icon.id]
  if (!value) return null
  return icon.url.replace('%s', value)
}
const icons = computed(() =>
  ((config.socialIcons as any[]) ?? [])
    .map((icon: any) => ({ icon, href: socialUrl(icon) }))
    .filter((entry: any) => entry.href),
)
</script>

<template>
  <footer>
    <div class="container">
      <div class="row justify-content-center mb-3">
        <div class="col-auto">
          <ul class="list-inline d-flex flex-wrap justify-content-center gap-2 mb-0">
            <li v-for="entry in icons" :key="entry.icon.id" class="list-inline-item">
              <a :href="entry.href" :title="entry.icon.title" target="_blank" rel="noopener noreferrer" class="footer-icon-btn">
                <i :class="entry.icon.icon" />
              </a>
            </li>
            <li v-if="params.rss" class="list-inline-item">
              <a href="/index.xml" title="RSS" class="footer-icon-btn">
                <i class="bi bi-rss" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="row">
        <div class="col-md-12">
          <p class="credits copyright text-muted small">
            <template v-if="author?.name">
              <a v-if="author.website" :href="author.website">{{ author.name }}</a>
              <template v-else>{{ author.name }}</template>
            </template>
            &nbsp;&bull;&nbsp;&copy;
            <template v-if="params.since">{{ params.since }} - {{ year }}</template>
            <template v-else>{{ year }}</template>
            &nbsp;&bull;&nbsp;
            <NuxtLink :to="localePath('/')">{{ config.title }}</NuxtLink>
          </p>
          <!-- Please don't remove this, keep my open source work credited. -->
          <p class="credits theme-by text-muted small">
            Powered by <a href="https://nuxt.com">Nuxt</a> &amp;
            <a href="https://github.com/binokochumolvarghese/lightbi-hugo">Lightbi</a>.&nbsp;
            Made with ❤ by <a href="https://binovarghese.com">Bino</a>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
