<script setup lang="ts">
const props = defineProps<{ page: number, totalPages: number }>()
const emit = defineEmits<{ (e: 'change', page: number): void }>()
</script>

<template>
  <div v-if="totalPages > 1" class="container">
    <div class="row font-sans">
      <div class="col-md-12 mt-10">
        <nav aria-label="Page navigation">
          <ul class="pagination justify-content-end">
            <li class="page-item" :class="{ disabled: page <= 1 }">
              <a class="page-link" href="#" @click.prevent="emit('change', page - 1)">&laquo;</a>
            </li>
            <li v-for="n in totalPages" :key="n" class="page-item" :class="{ active: n === page }">
              <a class="page-link" href="#" @click.prevent="emit('change', n)">{{ n }}</a>
            </li>
            <li class="page-item" :class="{ disabled: page >= totalPages }">
              <a class="page-link" href="#" @click.prevent="emit('change', page + 1)">&raquo;</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>
