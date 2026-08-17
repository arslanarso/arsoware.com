<script setup lang="ts">
import { useContent } from '../i18n/locale'
const c = useContent()
</script>

<template>
  <section id="process" class="process">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" v-reveal>{{ c.process.eyebrow }}</span>
        <h2 v-reveal="60">
          {{ c.process.titleBefore }}
          <span class="gradient-text">{{ c.process.titleHighlight }}</span>
          {{ c.process.titleAfter }}
        </h2>
        <p v-reveal="120">{{ c.process.subtitle }}</p>
      </div>

      <div class="steps">
        <div class="line"></div>
        <div v-for="(s, i) in c.process.steps" :key="s.no" class="step card" v-reveal="i * 100">
          <span class="no gradient-text">{{ s.no }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.line {
  position: absolute;
  top: 46px;
  left: 8%;
  right: 8%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
}

.step {
  padding: 30px 26px;
  z-index: 1;
}

.step:hover {
  transform: translateY(-6px);
  border-color: var(--border-strong);
}

.no {
  font-family: var(--font-head);
  font-size: 2.6rem;
  font-weight: 700;
  display: block;
  margin-bottom: 14px;
}

.step h3 {
  font-size: 1.2rem;
  margin-bottom: 10px;
}

.step p {
  color: var(--text-soft);
  font-size: 0.94rem;
}

@media (max-width: 900px) {
  .steps { grid-template-columns: repeat(2, 1fr); }
  .line { display: none; }
}

@media (max-width: 520px) {
  .steps { grid-template-columns: 1fr; }
}
</style>
