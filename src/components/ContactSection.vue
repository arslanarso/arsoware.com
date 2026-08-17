<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useContent } from '../i18n/locale'

const c = useContent()

const form = reactive({
  name: '',
  email: '',
  service: '',
  message: '',
})

const sent = ref(false)

const successTitle = computed(() =>
  c.value.contact.successTitle.replace('{name}', form.name),
)

function submit() {
  if (!form.name || !form.email) return
  sent.value = true
}
</script>

<template>
  <section id="contact" class="contact">
    <div class="container">
      <div class="panel card" v-reveal>
        <div class="info">
          <span class="eyebrow">{{ c.contact.eyebrow }}</span>
          <h2>
            {{ c.contact.titleBefore }}
            <span class="gradient-text">{{ c.contact.titleHighlight }}</span>
            {{ c.contact.titleAfter }}
          </h2>
          <p>{{ c.contact.desc }}</p>

          <ul class="info-list">
            <li v-for="item in c.contact.info" :key="item.label">
              <span class="i-label">{{ item.label }}</span>
              <a :href="item.href">{{ item.value }}</a>
            </li>
          </ul>
        </div>

        <form class="form" @submit.prevent="submit">
          <template v-if="!sent">
            <div class="field">
              <label>{{ c.contact.form.name }}</label>
              <input v-model="form.name" type="text" :placeholder="c.contact.form.namePh" required />
            </div>
            <div class="field">
              <label>{{ c.contact.form.email }}</label>
              <input v-model="form.email" type="email" :placeholder="c.contact.form.emailPh" required />
            </div>
            <div class="field">
              <label>{{ c.contact.form.service }}</label>
              <select v-model="form.service">
                <option v-for="s in c.contact.services" :key="s">{{ s }}</option>
              </select>
            </div>
            <div class="field">
              <label>{{ c.contact.form.project }}</label>
              <textarea v-model="form.message" rows="4" :placeholder="c.contact.form.projectPh"></textarea>
            </div>
            <button type="submit" class="btn btn-primary full">{{ c.contact.form.submit }}</button>
          </template>

          <div v-else class="success">
            <div class="check-big">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.6"
                  stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <h3>{{ successTitle }}</h3>
            <p>{{ c.contact.successDesc }}</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  padding: 46px;
  box-shadow: var(--shadow-glow);
  overflow: hidden;
}

.info h2 {
  font-size: clamp(1.8rem, 3.4vw, 2.5rem);
  margin: 16px 0 16px;
}

.info > p {
  color: var(--text-soft);
  max-width: 420px;
}

.info-list {
  list-style: none;
  margin-top: 32px;
  display: grid;
  gap: 18px;
}

.info-list li {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.i-label {
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.info-list a {
  font-family: var(--font-head);
  font-size: 1.05rem;
  transition: color 0.2s ease;
}

.info-list a:hover {
  color: var(--brand-cyan);
}

/* Form */
.form {
  display: grid;
  gap: 16px;
  align-content: start;
  background: rgba(6, 9, 18, 0.4);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 30px;
}

.field {
  display: grid;
  gap: 7px;
}

.field label {
  font-size: 0.85rem;
  color: var(--text-soft);
  font-weight: 500;
}

input,
select,
textarea {
  width: 100%;
  font-family: inherit;
  font-size: 0.95rem;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px 14px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  resize: vertical;
}

input::placeholder,
textarea::placeholder {
  color: var(--muted);
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--brand-cyan);
  box-shadow: 0 0 0 3px rgba(52, 226, 214, 0.12);
}

select option {
  background: var(--bg-3);
}

.full {
  width: 100%;
  margin-top: 4px;
}

.success {
  text-align: center;
  display: grid;
  place-items: center;
  gap: 12px;
  padding: 30px 10px;
}

.check-big {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #04122b;
  background: var(--gradient-brand);
}

.check-big svg {
  width: 32px;
  height: 32px;
}

.success h3 {
  font-size: 1.4rem;
}

.success p {
  color: var(--text-soft);
  max-width: 320px;
}

@media (max-width: 860px) {
  .panel {
    grid-template-columns: 1fr;
    padding: 30px;
  }
}
</style>
