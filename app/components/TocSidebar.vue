<script setup lang="ts">
defineProps<{ links: any[] }>()
</script>

<template>
  <div class="toc-sidebar">
    <p class="toc-sidebar-title">On this page</p>
    <nav class="toc-nav">
      <ul>
        <li v-for="link in links" :key="link.id">
          <a :href="`#${link.id}`">{{ link.text }}</a>
          <ul v-if="link.children?.length">
            <li v-for="child in link.children" :key="child.id">
              <a :href="`#${child.id}`">{{ child.text }}</a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </div>
</template>
