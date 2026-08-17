<script setup lang="ts">
import { useContent } from '../i18n/locale'

const c = useContent()
const year = new Date().getFullYear()
const socials = ['in', 'X', 'gh', 'ig']
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="top">
        <div class="brand-col">
          <img src="/logo/arsoware-logo-horizontal-light.png" alt="Arsoware — Yazılım & Dijital Çözümler" />
          <p>{{ c.footer.brandDesc }}</p>
          <div class="socials">
            <a v-for="s in socials" :key="s" href="#" :aria-label="s">{{ s }}</a>
          </div>
        </div>

        <div v-for="col in c.footer.columns" :key="col.title" class="col">
          <h4>{{ col.title }}</h4>
          <ul>
            <li v-for="l in col.links" :key="l"><a href="#">{{ l }}</a></li>
          </ul>
        </div>
      </div>

      <div class="bottom">
        <span>© {{ year }} Arsoware. {{ c.footer.rights }}</span>
        <div class="legal">
          <a v-for="item in c.footer.legal" :key="item" href="#">{{ item }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  padding: 70px 0 34px;
  background: linear-gradient(180deg, transparent, rgba(10, 16, 38, 0.5));
}

.top {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 44px;
  border-bottom: 1px solid var(--border);
}

.brand-col img {
  height: 32px;
  margin-bottom: 18px;
}

.brand-col p {
  color: var(--text-soft);
  font-size: 0.94rem;
  max-width: 320px;
  margin-bottom: 22px;
}

.socials {
  display: flex;
  gap: 10px;
}

.socials a {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-soft);
  transition: all 0.2s ease;
}

.socials a:hover {
  border-color: var(--brand-cyan);
  color: var(--text);
  transform: translateY(-2px);
}

.col h4 {
  font-size: 0.95rem;
  margin-bottom: 18px;
}

.col ul {
  list-style: none;
  display: grid;
  gap: 12px;
}

.col a {
  color: var(--text-soft);
  font-size: 0.92rem;
  transition: color 0.2s ease;
}

.col a:hover {
  color: var(--brand-cyan);
}

.bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 26px;
  color: var(--muted);
  font-size: 0.87rem;
  flex-wrap: wrap;
  gap: 12px;
}

.legal {
  display: flex;
  gap: 22px;
}

.legal a:hover {
  color: var(--text);
}

@media (max-width: 860px) {
  .top {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  .brand-col {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {
  .top {
    grid-template-columns: 1fr;
  }
}
</style>
