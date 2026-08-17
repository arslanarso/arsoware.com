import { messages, type Lang } from './content'

const SITE_URL = 'https://arsoware.com/'

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// Keeps the document head in sync with the active language for SEO,
// social sharing (Open Graph / Twitter) and correct hreflang signals.
export function applySeo(lang: Lang) {
  const seo = messages[lang].seo
  const ogLocale = lang === 'tr' ? 'tr_TR' : 'en_US'
  const ogLocaleAlt = lang === 'tr' ? 'en_US' : 'tr_TR'

  document.title = seo.title

  setMeta('meta[name="description"]', 'name', 'description', seo.description)
  setMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords)

  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle)
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription)
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', ogLocale)
  setMeta('meta[property="og:locale:alternate"]', 'property', 'og:locale:alternate', ogLocaleAlt)

  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.ogTitle)
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.ogDescription)

  document.documentElement.setAttribute('lang', lang)
}

export { SITE_URL }
