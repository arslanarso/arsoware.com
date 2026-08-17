<script setup lang="ts">
const projects = [
  {
    title: 'Finmark',
    category: 'Fintech · SaaS Panel',
    desc: 'Gerçek zamanlı finans yönetim paneli ve mobil uygulaması.',
    grad: 'linear-gradient(135deg, #0f2a6b, #34e2d6)',
    tags: ['Web', 'Mobil', 'Dashboard'],
  },
  {
    title: 'Nova Store',
    category: 'E-Ticaret',
    desc: 'Yüksek dönüşümlü, çok dilli e-ticaret platformu.',
    grad: 'linear-gradient(135deg, #2f5be0, #7a34e2)',
    tags: ['E-Ticaret', 'Ödeme', 'SEO'],
  },
  {
    title: 'MediPlus',
    category: 'Sağlık · Mobil',
    desc: 'Randevu ve tele-sağlık için iOS & Android uygulaması.',
    grad: 'linear-gradient(135deg, #106b5a, #34e27a)',
    tags: ['iOS', 'Android', 'API'],
  },
  {
    title: 'BuildFlow',
    category: 'Kurumsal Yazılım',
    desc: 'İnşaat firmaları için saha yönetim ve raporlama sistemi.',
    grad: 'linear-gradient(135deg, #b3541e, #febc2e)',
    tags: ['SaaS', 'Panel', 'Otomasyon'],
  },
]
</script>

<template>
  <section id="work" class="work">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" v-reveal>Seçili İşler</span>
        <h2 v-reveal="60">Ürettiğimiz <span class="gradient-text">dijital çözümler</span></h2>
        <p v-reveal="120">
          Farklı sektörlerde markaların dijital dönüşümüne öncülük ettik.
        </p>
      </div>

      <div class="grid">
        <article
          v-for="(p, i) in projects"
          :key="p.title"
          class="card project"
          v-reveal="i * 90"
        >
          <div class="thumb" :style="{ background: p.grad }">
            <span class="cat">{{ p.category }}</span>
            <span class="arrow">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </div>
          <div class="body">
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
            <div class="tags">
              <span v-for="t in p.tags" :key="t">{{ t }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.project {
  overflow: hidden;
  padding: 0;
}

.project:hover {
  transform: translateY(-8px);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-glow);
}

.thumb {
  position: relative;
  aspect-ratio: 16 / 8;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px;
}

.thumb::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 120% at 100% 0%, transparent, rgba(6, 9, 18, 0.55));
}

.cat {
  position: relative;
  z-index: 1;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(6, 9, 18, 0.4);
  backdrop-filter: blur(6px);
  color: #fff;
}

.arrow {
  position: relative;
  z-index: 1;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  transition: transform 0.3s ease, background 0.3s ease;
}

.project:hover .arrow {
  transform: rotate(0) scale(1.08);
  background: rgba(255, 255, 255, 0.28);
}

.arrow svg {
  width: 20px;
  height: 20px;
}

.body {
  padding: 24px 26px 28px;
}

.body h3 {
  font-size: 1.35rem;
  margin-bottom: 8px;
}

.body p {
  color: var(--text-soft);
  font-size: 0.96rem;
  margin-bottom: 16px;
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
}

@media (max-width: 760px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
