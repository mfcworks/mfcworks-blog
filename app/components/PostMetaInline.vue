<script setup lang="ts">
const props = defineProps<{ item: any }>()
const config = useAppConfig()
const params = config.params as any
const dateStr = computed(() => formatDate(props.item?.date))
const lastmodStr = computed(() => formatDate(props.item?.lastmod ?? props.item?.date))
</script>

<template>
  <span class="post-meta text-muted">
    {{ dateStr }}
    <template v-if="params.lastmod && lastmodStr !== dateStr">
      (Last modified on {{ lastmodStr }})
    </template>
  </span>
</template>
