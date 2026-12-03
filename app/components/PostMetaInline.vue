<script setup lang="ts">
const props = defineProps<{ item: any }>()
const config = useAppConfig()
const { locale } = useI18n()
const intlLocale = computed(() => locale.value === 'en' ? 'en-GB' : locale.value)
const params = config.params as any
const dateStr = computed(() => formatDate(props.item?.date, intlLocale.value))
const lastmodStr = computed(() => formatDate(props.item?.lastmod ?? props.item?.date, intlLocale.value))
</script>

<template>
  <span class="post-meta text-muted">
    {{ dateStr }}
    <template v-if="params.lastmod && lastmodStr !== dateStr">
      (Last modified on {{ lastmodStr }})
    </template>
  </span>
</template>
