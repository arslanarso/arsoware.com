<script setup lang="ts">
import { useContent } from '../i18n/locale'
const c = useContent()
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow" v-reveal>{{ c.hero.eyebrow }}</span>

        <h1 v-reveal="80">
          {{ c.hero.titleBefore }}
          <span class="gradient-text">{{ c.hero.titleHighlight }}</span>
          {{ c.hero.titleAfter }}
        </h1>

        <p class="lead" v-reveal="160">{{ c.hero.lead }}</p>

        <div class="hero-actions" v-reveal="240">
          <a href="#contact" class="btn btn-primary">
            {{ c.hero.ctaPrimary }}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a href="#services" class="btn btn-ghost">{{ c.hero.ctaSecondary }}</a>
        </div>

        <div class="hero-stats" v-reveal="320">
          <div v-for="s in c.hero.stats" :key="s.label" class="stat">
            <strong class="gradient-text">{{ s.value }}</strong>
            <span>{{ s.label }}</span>
          </div>
        </div>
      </div>

      <div class="hero-visual" v-reveal="200">
        <div class="glow-ring"></div>
        <div class="logo-orb">
          <img src="/logo/arsoware-logo-stacked-light.png" alt="Arsoware logosu" />
        </div>

        <div class="float-card card f1">
          <span class="dot green"></span>
          <div>
            <b>{{ c.hero.floating[0].title }}</b>
            <small>{{ c.hero.floating[0].sub }}</small>
          </div>
        </div>

        <div class="float-card card f2">
          <span class="dot blue"></span>
          <div>
            <b>{{ c.hero.floating[1].title }}</b>
            <small>{{ c.hero.floating[1].sub }}</small>
          </div>
        </div>

        <div class="float-card card f3">
          <span class="dot cyan"></span>
          <div>
            <b>{{ c.hero.floating[2].title }}</b>
            <small>{{ c.hero.floating[2].sub }}</small>
          </div>
        </div>
      </div>
    </div>

    <div class="marquee" v-reveal>
      <div class="marquee-track">
        <span v-for="t in [1, 2]" :key="t">{{ c.hero.marquee.repeat(2) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 168px 0 60px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 56px;
  align-items: center;
}

.hero-copy h1 {
  font-size: clamp(2.4rem, 5.2vw, 4rem);
  margin: 22px 0 20px;
}

.lead {
  font-size: 1.12rem;
  color: var(--text-soft);
  max-width: 540px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  margin: 34px 0 44px;
  flex-wrap: wrap;
}

.hero-stats {
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
}

.stat strong {
  display: block;
  font-family: var(--font-head);
  font-size: 1.9rem;
}

.stat span {
  font-size: 0.9rem;
  color: var(--muted);
}

/* Visual */
.hero-visual {
  position: relative;
  aspect-ratio: 1 / 1;
  display: grid;
  place-items: center;
}

.glow-ring {
  position: absolute;
  width: 82%;
  height: 82%;
  border-radius: 50%;
  background: conic-gradient(from 0deg, #34e2d6, #2f5be0, #34e2d6);
  filter: blur(56px);
  opacity: 0.5;
  animation: spin 14s linear infinite;
}

.logo-orb {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
}

.logo-orb img {
  width: 96%;
  filter: drop-shadow(0 24px 55px rgba(41, 168, 224, 0.45));
}

.float-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 17px;
  border-radius: 16px;
  background: rgba(10, 16, 38, 0.82);
  animation: floaty 5.5s ease-in-out infinite;
}

.float-card b {
  display: block;
  font-size: 0.9rem;
  font-family: var(--font-head);
}

.float-card small {
  color: var(--muted);
  font-size: 0.76rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dot.green { background: #34e27a; box-shadow: 0 0 10px #34e27a; }
.dot.blue { background: #2f5be0; box-shadow: 0 0 10px #2f5be0; }
.dot.cyan { background: #34e2d6; box-shadow: 0 0 10px #34e2d6; }

.f1 { top: 8%; left: -6%; animation-delay: 0s; }
.f2 { bottom: 14%; left: -4%; animation-delay: 1.4s; }
.f3 { top: 22%; right: -6%; animation-delay: 2.6s; }

@keyframes floaty {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Marquee */
.marquee {
  margin-top: 70px;
  overflow: hidden;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 18px 0;
  -webkit-mask-image: linear-gradient(90deg, transparent, black 12%, black 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, black 12%, black 88%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: scroll 32s linear infinite;
}

.marquee-track span {
  font-family: var(--font-head);
  font-size: 1.05rem;
  color: var(--text-soft);
  white-space: nowrap;
  padding-right: 12px;
}

@keyframes scroll {
  to { transform: translateX(-50%); }
}

@media (max-width: 860px) {
  .hero {
    padding: 130px 0 40px;
  }
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 60px;
  }
  .hero-visual {
    max-width: 420px;
    margin: 0 auto;
    width: 100%;
  }
  .float-card { animation: none; }
}
</style>
