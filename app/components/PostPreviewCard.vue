<script setup lang="ts">
const props = withDefaults(defineProps<{ item: any, placement?: string }>(), {})
const config = useAppConfig()
const placement = computed(() => props.placement ?? (config.params as any).previewCardImagePlacement ?? 'bottom')
</script>

<template>
  <PostPreviewTop v-if="placement === 'top'" :item="item" />
  <PostPreviewImgLess v-else-if="placement === 'none'" :item="item" />
  <PostPreviewMiddle v-else-if="placement === 'middle'" :item="item" />
  <PostPreviewBottom v-else :item="item" />
</template>
