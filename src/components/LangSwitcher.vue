<script setup lang="ts">
import { locale, setLocale } from '../i18n/locale'
import type { Lang } from '../i18n/content'

const langs: { code: Lang; label: string }[] = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
]
</script>

<template>
  <div class="lang" role="group" aria-label="Dil / Language">
    <button
      v-for="l in langs"
      :key="l.code"
      :class="{ active: locale === l.code }"
      :aria-pressed="locale === l.code"
      @click="setLocale(l.code)"
    >
      {{ l.label }}
    </button>
  </div>
</template>

<style scoped>
.lang {
  display: inline-flex;
  padding: 4px;
  gap: 2px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
}

.lang button {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--muted);
  padding: 6px 12px;
  border-radius: 999px;
  transition: color 0.2s ease, background 0.2s ease;
}

.lang button:hover {
  color: var(--text);
}

.lang button.active {
  color: #04122b;
  background: var(--gradient-brand);
}
</style>
