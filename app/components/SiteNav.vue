<script setup lang="ts">
const config = useAppConfig()
const route = useRoute()
const menu = [...(config.menu as any).main].sort((a: any, b: any) => a.weight - b.weight)

function isActive(item: any): boolean {
  if (item.url === '/') return route.path === '/'
  return route.path.startsWith(item.url)
}
</script>

<template>
  <div class="container fixed-top mw-100">
    <div class="row justify-content-center">
      <div class="col-sm-12 col-md-12 col-lg-10 col-xl-10">
        <nav class="navbar navbar-expand-lg navbar-light fixed-top p-0">
          <div class="container">
            <NuxtLink class="navbar-brand fw-bold" to="/">{{ config.title }}</NuxtLink>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
              aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon" />
            </button>

            <div id="navbarNav" class="collapse navbar-collapse justify-content-end">
              <ul class="navbar-nav mb-2 mb-lg-0 align-items-baseline">
                <template v-for="item in menu" :key="item.name">
                  <li v-if="item.children?.length" class="nav-item dropdown">
                    <a class="nav-link d-flex align-items-center gap-1 dropdown-toggle" href="#" role="button"
                      data-bs-toggle="dropdown" aria-expanded="false">
                      {{ item.name }}
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                      <li v-for="child in item.children" :key="child.name">
                        <NuxtLink class="dropdown-item" :to="child.url">{{ child.name }}</NuxtLink>
                      </li>
                    </ul>
                  </li>
                  <li v-else class="nav-item">
                    <NuxtLink class="nav-link" :class="{ active: isActive(item) }" :title="item.name" :to="item.url">
                      {{ item.name }}
                    </NuxtLink>
                  </li>
                </template>

                <!-- Language switcher: enabled in the i18n step (Step 21) -->

                <!-- Theme switcher: behaviour is wired in the dark-mode step (Step 15) -->
                <li class="nav-item nav-link">
                  <a id="dark-mode-toggle" class="bi bi-moon-stars" role="button" aria-label="Toggle dark mode" />
                </li>

                <!-- Pagefind search: index/modal wired in the search step (Step 16) -->
                <li class="nav-item">
                  <button class="nav-search-btn bi bi-search border-0 bg-transparent p-0" type="button"
                    data-bs-toggle="modal" data-bs-target="#searchModal" aria-label="Search" />
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </div>
  </div>
</template>
