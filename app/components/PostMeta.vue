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
  <div class="row post-meta text-muted mt-2">
    <div class="col-sm-12 col-md-7 px-0 mb-1">
      {{ dateStr }}
    </div>
    <div class="col-sm-12 col-md-5 text-sm-start text-md-end px-0">
      <template v-if="params.lastmod && lastmodStr !== dateStr">
        Last updated on: {{ lastmodStr }}
      </template>
    </div>
  </div>
</template>
