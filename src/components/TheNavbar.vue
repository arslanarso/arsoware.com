<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import LangSwitcher from './LangSwitcher.vue'
import { useContent } from '../i18n/locale'

const c = useContent()
const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function close() {
  menuOpen.value = false
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header :class="['nav', { scrolled }]">
    <div class="container nav-inner">
      <a href="#top" class="brand" @click="close">
        <img src="/logo/arsoware-logo-horizontal-light.png" alt="Arsoware — Yazılım & Dijital Çözümler" />
      </a>

      <nav :class="['nav-links', { open: menuOpen }]">
        <a v-for="l in c.nav.links" :key="l.href" :href="l.href" @click="close">{{ l.label }}</a>
        <LangSwitcher class="nav-lang-mobile" />
        <a href="#contact" class="btn btn-primary nav-cta" @click="close">{{ c.nav.cta }}</a>
      </nav>

      <div class="nav-right">
        <LangSwitcher class="nav-lang-desktop" />
        <button
          class="burger"
          :aria-expanded="menuOpen"
          aria-label="Menü"
          @click="menuOpen = !menuOpen"
        >
          <span :class="{ x: menuOpen }"></span>
          <span :class="{ x: menuOpen }"></span>
          <span :class="{ x: menuOpen }"></span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 16px 0;
  transition: background 0.3s ease, border-color 0.3s ease, padding 0.3s ease;
  border-bottom: 1px solid transparent;
}

.nav.scrolled {
  background: rgba(6, 9, 18, 0.72);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  padding: 10px 0;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand img {
  height: 34px;
  width: auto;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 34px;
}

.nav-links a:not(.nav-cta) {
  font-size: 0.95rem;
  color: var(--text-soft);
  font-weight: 500;
  position: relative;
  transition: color 0.2s ease;
}

.nav-links a:not(.nav-cta)::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--gradient-brand);
  transition: width 0.25s ease;
}

.nav-links a:not(.nav-cta):hover {
  color: var(--text);
}

.nav-links a:not(.nav-cta):hover::after {
  width: 100%;
}

.nav-cta {
  padding: 11px 22px;
  font-size: 0.9rem;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.nav-lang-mobile {
  display: none;
}

.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
}

.burger span {
  width: 24px;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.burger span.x:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.burger span.x:nth-child(2) {
  opacity: 0;
}
.burger span.x:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 860px) {
  .burger {
    display: flex;
  }

  .nav-lang-desktop {
    display: none;
  }

  .nav-lang-mobile {
    display: inline-flex;
  }

  .nav-links {
    position: fixed;
    inset: 0 0 0 auto;
    width: min(80vw, 320px);
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 26px;
    padding: 40px;
    background: rgba(8, 12, 28, 0.96);
    backdrop-filter: blur(20px);
    border-left: 1px solid var(--border);
    transform: translateX(100%);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .nav-links.open {
    transform: translateX(0);
  }

  .nav-links a:not(.nav-cta) {
    font-size: 1.2rem;
  }

  .nav-cta {
    margin-top: 8px;
  }
}
</style>
