<script setup lang="ts">
import { useContent } from '../i18n/locale'
const c = useContent()
</script>

<template>
  <section id="services">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" v-reveal>{{ c.services.eyebrow }}</span>
        <h2 v-reveal="60">
          {{ c.services.titleBefore }}
          <span class="gradient-text">{{ c.services.titleHighlight }}</span>
          {{ c.services.titleAfter }}
        </h2>
        <p v-reveal="120">{{ c.services.subtitle }}</p>
      </div>

      <div class="grid">
        <article
          v-for="(s, i) in c.services.items"
          :key="s.title"
          class="card service"
          v-reveal="i * 80"
        >
          <div class="icon">
            <!-- web -->
            <svg v-if="s.icon === 'web'" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7" />
              <path d="M3 8h18M7 12h6M7 15h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            </svg>
            <!-- mobile -->
            <svg v-else-if="s.icon === 'mobile'" viewBox="0 0 24 24" fill="none">
              <rect x="7" y="2.5" width="10" height="19" rx="2.4" stroke="currentColor" stroke-width="1.7" />
              <path d="M11 18.5h2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            </svg>
            <!-- cart -->
            <svg v-else-if="s.icon === 'cart'" viewBox="0 0 24 24" fill="none">
              <path d="M3 4h2l2 12h11l2-8H6.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
            <!-- design -->
            <svg v-else-if="s.icon === 'design'" viewBox="0 0 24 24" fill="none">
              <path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4L12 3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
            </svg>
            <!-- architecture -->
            <svg v-else-if="s.icon === 'arch'" viewBox="0 0 24 24" fill="none">
              <path d="M12 3l8 4.2-8 4.2-8-4.2L12 3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
              <path d="M4 12l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <!-- code -->
            <svg v-else-if="s.icon === 'code'" viewBox="0 0 24 24" fill="none">
              <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <!-- cloud -->
            <svg v-else viewBox="0 0 24 24" fill="none">
              <path d="M7 18a4 4 0 010-8 5 5 0 019.6-1.3A3.7 3.7 0 0117.5 18H7z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
            </svg>
          </div>

          <h3>{{ s.title }}</h3>
          <p>{{ s.desc }}</p>

          <div class="tags">
            <span v-for="t in s.tags" :key="t">{{ t }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.service {
  padding: 32px 28px;
  overflow: hidden;
}

.service::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--gradient-brand);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s ease;
}

.service:hover {
  transform: translateY(-8px);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-glow);
}

.service:hover::before {
  transform: scaleX(1);
}

.icon {
  width: 54px;
  height: 54px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  margin-bottom: 22px;
  color: var(--brand-cyan);
  background: var(--gradient-brand-soft);
  border: 1px solid var(--border);
}

.icon svg {
  width: 27px;
  height: 27px;
}

.service h3 {
  font-size: 1.28rem;
  margin-bottom: 10px;
}

.service p {
  color: var(--text-soft);
  font-size: 0.97rem;
  margin-bottom: 20px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tags span {
  font-size: 0.76rem;
  color: var(--text-soft);
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
}

@media (max-width: 960px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 620px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
