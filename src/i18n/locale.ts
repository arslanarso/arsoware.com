import { computed, ref } from 'vue'
import { messages, type Lang } from './content'
import { applySeo } from './seo'

const STORAGE_KEY = 'arsoware-lang'

function normalize(value: string | null | undefined): Lang | null {
  if (!value) return null
  const v = value.toLowerCase()
  if (v.startsWith('tr')) return 'tr'
  if (v.startsWith('en')) return 'en'
  return null
}

function browserGuess(): Lang {
  const nav = normalize(navigator.language)
  return nav ?? 'en'
}

function urlParamLang(): Lang | null {
  try {
    return normalize(new URLSearchParams(window.location.search).get('lang'))
  } catch {
    return null
  }
}

const fromUrl = urlParamLang()
const stored = normalize(localStorage.getItem(STORAGE_KEY))

// Priority: explicit ?lang= URL param > saved preference > browser language.
export const locale = ref<Lang>(fromUrl ?? stored ?? browserGuess())
// Allow IP detection to override only when the user hasn't expressed a choice.
const autoDetect = ref(fromUrl === null && stored === null)

applySeo(locale.value)

export function setLocale(lang: Lang, persist = true) {
  locale.value = lang
  applySeo(lang)
  if (persist) {
    autoDetect.value = false
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore storage errors */
    }
  }
}

// Detect country by IP: Turkey -> Turkish, everywhere else -> English.
// Runs only when the user hasn't picked a language manually before.
export async function detectByIp() {
  if (!autoDetect.value) return
  try {
    const res = await fetch('https://ipapi.co/country/', { cache: 'no-store' })
    const code = (await res.text()).trim().toUpperCase()
    if (!autoDetect.value) return // user chose in the meantime
    setLocale(code === 'TR' ? 'tr' : 'en', false)
  } catch {
    // Network/geo lookup failed: keep the browser-based guess.
  }
}

export function useContent() {
  return computed(() => messages[locale.value])
}
