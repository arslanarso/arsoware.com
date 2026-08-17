import type { Directive } from 'vue'

// Adds `is-visible` when the element scrolls into view.
// Usage: v-reveal or v-reveal="150" (delay in ms)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
)

export const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    }
    observer.observe(el)
  },
  unmounted(el) {
    observer.unobserve(el)
  },
}
