<script setup lang="ts">
import { useContent } from '../i18n/locale'
const c = useContent()
</script>

<template>
  <section id="solutions" class="solutions">
    <div class="container split">
      <div class="left">
        <span class="eyebrow" v-reveal>{{ c.solutions.eyebrow }}</span>
        <h2 v-reveal="60">
          {{ c.solutions.titleBefore }}
          <span class="gradient-text">{{ c.solutions.titleHighlight }}</span>
          {{ c.solutions.titleAfter }}
        </h2>
        <p class="intro" v-reveal="120">{{ c.solutions.intro }}</p>

        <ul class="features">
          <li v-for="(f, i) in c.solutions.features" :key="f.title" v-reveal="i * 90">
            <span class="check">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4"
                  stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <div>
              <b>{{ f.title }}</b>
              <p>{{ f.desc }}</p>
            </div>
          </li>
        </ul>
      </div>

      <div class="right" v-reveal="160">
        <div class="arch card">
          <span class="arch-tag">{{ c.solutions.archTag }}</span>
          <div class="arch-core">
            <img src="/logo/arsoware-logo-stacked-light.png" alt="Arsoware" />
          </div>
          <div class="arch-nodes">
            <span v-for="n in c.solutions.nodes" :key="n">{{ n }}</span>
          </div>
          <p class="arch-note">{{ c.solutions.archNote }}</p>
        </div>

        <div class="impact card">
          <div v-for="m in c.solutions.impact" :key="m.label" class="impact-item">
            <strong class="gradient-text">{{ m.value }}</strong>
            <span>{{ m.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.left h2 {
  font-size: clamp(2rem, 4vw, 2.9rem);
  margin: 18px 0 16px;
}

.intro {
  color: var(--text-soft);
  font-size: 1.05rem;
  margin-bottom: 34px;
}

.features {
  list-style: none;
  display: grid;
  gap: 22px;
}

.features li {
  display: flex;
  gap: 15px;
}

.check {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  color: #04122b;
  background: var(--gradient-brand);
}

.check svg {
  width: 19px;
  height: 19px;
}

.features b {
  font-family: var(--font-head);
  font-size: 1.05rem;
}

.features p {
  color: var(--muted);
  font-size: 0.94rem;
}

/* Right column */
.right {
  display: grid;
  gap: 20px;
}

.arch {
  position: relative;
  padding: 34px 30px 30px;
  text-align: center;
  overflow: hidden;
  box-shadow: var(--shadow-glow);
}

.arch::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(70% 60% at 50% 0%, rgba(52, 226, 214, 0.12), transparent 70%);
  pointer-events: none;
}

.arch-tag {
  position: relative;
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--brand-cyan);
  margin-bottom: 22px;
}

.arch-core {
  position: relative;
  width: 132px;
  height: 132px;
  margin: 0 auto 26px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 40%, rgba(52, 226, 214, 0.16), rgba(10, 16, 38, 0.4));
  border: 1px solid var(--border-strong);
}

.arch-core::after {
  content: "";
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  border: 1px dashed rgba(120, 180, 255, 0.28);
  animation: spin 20s linear infinite;
}

.arch-core img {
  width: 74%;
  filter: drop-shadow(0 10px 24px rgba(41, 168, 224, 0.4));
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.arch-nodes {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 9px;
  margin-bottom: 18px;
}

.arch-nodes span {
  font-size: 0.84rem;
  font-weight: 500;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-soft);
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.arch-nodes span:hover {
  border-color: var(--brand-cyan);
  color: var(--text);
  transform: translateY(-2px);
}

.arch-note {
  position: relative;
  color: var(--muted);
  font-size: 0.9rem;
  max-width: 320px;
  margin: 0 auto;
}

.impact {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 24px;
  text-align: center;
}

.impact-item strong {
  display: block;
  font-family: var(--font-head);
  font-size: 1.7rem;
}

.impact-item span {
  font-size: 0.82rem;
  color: var(--muted);
}

@media (max-width: 900px) {
  .split {
    grid-template-columns: 1fr;
    gap: 44px;
  }
}
</style>
