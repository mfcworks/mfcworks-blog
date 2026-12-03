<script setup lang="ts">
// Port of lightbi/layouts/partials/footer_custom.html (exampleSite override):
// back-to-top button, Pagefind search modal, copy-code buttons,
// heading anchors, active TOC highlighting, Ctrl/Cmd+K search shortcut.
const route = useRoute()

function initPageEnhancements() {
  if (import.meta.server) return
  const w = window as any

  // Copy code buttons
  document.querySelectorAll('.highlight, pre').forEach((block: Element) => {
    if (block.querySelector('.copy-code-button')) return
    const pre = block.tagName === 'PRE' ? block : block.querySelector('pre')
    if (!pre) return
    const copyBtn = document.createElement('button')
    copyBtn.className = 'copy-code-button'
    copyBtn.textContent = 'Copy'
    copyBtn.addEventListener('click', () => {
      const text = (pre.querySelector('code') || pre as HTMLElement).innerText
      const done = () => {
        copyBtn.textContent = 'Copied!'
        copyBtn.classList.add('copied')
        setTimeout(() => { copyBtn.textContent = 'Copy'; copyBtn.classList.remove('copied') }, 2000)
      }
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done)
      } else { done() }
    })
    ;(block as HTMLElement).style.position = 'relative'
    block.appendChild(copyBtn)
  })

  // Heading anchors
  const article = document.querySelector('.blog-post')
  if (article) {
    article.querySelectorAll('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]').forEach((h) => {
      if (h.querySelector('.heading-anchor')) return
      const a = document.createElement('a')
      a.href = '#' + h.id
      a.className = 'heading-anchor'
      a.setAttribute('aria-hidden', 'true')
      a.textContent = '#'
      h.appendChild(a)
    })
  }

  // Active TOC link
  const tocSidebar = document.querySelector('.toc-sidebar')
  if (tocSidebar && article && w.__lbTocObserver) {
    w.__lbTocObserver.disconnect()
    w.__lbTocObserver = null
  }
  if (tocSidebar && article) {
    const tocLinks = Array.from(tocSidebar.querySelectorAll('.toc-nav a'))
    const headings = Array.from(article.querySelectorAll('h1[id], h2[id], h3[id], h4[id]'))
    if (tocLinks.length && headings.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((l) => l.classList.remove('toc-active'))
            const active = tocSidebar.querySelector(`.toc-nav a[href="#${entry.target.id}"]`)
            if (active) active.classList.add('toc-active')
          }
        })
      }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 })
      headings.forEach((h) => observer.observe(h))
      w.__lbTocObserver = observer
    }
  }
}

onMounted(() => {
  const w = window as any

  // Back to top
  const btn = document.getElementById('back-to-top')
  if (btn && !w.__lbBackToTopInit) {
    w.__lbBackToTopInit = true
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 300)
    }, { passive: true })
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }

  // Pagefind search: initialise lazily when the modal is first shown
  const searchModalEl = document.getElementById('searchModal')
  let searchInited = false
  if (searchModalEl && !w.__lbSearchInit) {
    w.__lbSearchInit = true
    searchModalEl.addEventListener('shown.bs.modal', () => {
      if (!searchInited && w.PagefindUI) {
        new w.PagefindUI({ element: '#pagefind-search', showImages: false, resetStyles: false })
        searchInited = true
      }
      setTimeout(() => {
        const input = document.querySelector('#pagefind-search input[type="text"]') as HTMLInputElement | null
        if (input) input.focus()
      }, 100)
    })
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        if (w.bootstrap) w.bootstrap.Modal.getOrCreateInstance(searchModalEl).show()
      }
    })
  }

  initPageEnhancements()
})

watch(() => route.path, () => {
  nextTick(() => setTimeout(initPageEnhancements, 50))
})
</script>

<template>
  <button id="back-to-top" class="back-to-top" aria-label="Back to top">
    <i class="bi bi-arrow-up" />
  </button>

  <div id="searchModal" class="modal fade" tabindex="-1" aria-label="Search" aria-modal="true" role="dialog">
    <div class="modal-dialog modal-lg modal-dialog-centered">
      <div class="modal-content search-modal-content border-0 shadow-lg">
        <div class="modal-header border-0 pt-3 pb-0 px-4">
          <small class="text-muted">
            Type to search &nbsp;<kbd class="search-kbd">Esc</kbd> to close
            &nbsp;&middot;&nbsp;<kbd class="search-kbd">Ctrl K</kbd> to reopen
          </small>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
        </div>
        <div class="modal-body px-4 pb-4 pt-2">
          <div id="pagefind-search" />
        </div>
      </div>
    </div>
  </div>
</template>
