import { localizeDocument, preferredLocale, reloadWhenLocaleChanges, saveLocale, translator } from './locale.js'
import messages from './site-messages.js'

const locale = preferredLocale()
const t = translator(messages, locale)
localizeDocument(locale, t)
reloadWhenLocaleChanges(locale)

const toggle = document.querySelector('[data-language-toggle]')
if (toggle) {
  const next = locale === 'en' ? 'zh-CN' : 'en'
  toggle.setAttribute('aria-label', t(next === 'en' ? 'Switch to English' : 'Switch to Chinese'))
  toggle.title = toggle.getAttribute('aria-label')
  toggle.addEventListener('click', () => {
    saveLocale(next)
    location.reload()
  })
}
