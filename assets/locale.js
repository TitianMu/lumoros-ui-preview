export const languageCookie = 'lumoros_locale'

export function normalizeLocale(value) {
  return value === 'zh-CN' ? 'zh-CN' : 'en'
}

export function readCookie(name, cookies = document.cookie) {
  for (const item of cookies.split(';')) {
    const cookie = item.trim()
    if (!cookie.startsWith(`${name}=`)) continue
    const value = cookie.slice(name.length + 1)
    try { return decodeURIComponent(value) } catch { return value }
  }
  return ''
}

export function preferredLocale() {
  return normalizeLocale(readCookie(languageCookie))
}

// The public site's existing header is the only UI that writes this preference.
export function saveLocale(locale) {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${languageCookie}=${normalizeLocale(locale)}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
}

export function translator(catalog, locale) {
  const messages = catalog[normalizeLocale(locale)] ?? {}
  return (key, values = {}) => {
    const text = Object.hasOwn(messages, key) ? messages[key] : key
    return text.replace(/\{([A-Za-z_]\w*)\}/g, (original, name) =>
      Object.hasOwn(values, name) ? String(values[name]) : original)
  }
}

export function reloadWhenLocaleChanges(locale) {
  function refreshPreference() {
    if (preferredLocale() !== locale) location.reload()
  }
  // Back navigation and switching tabs can reveal an older language choice.
  window.addEventListener('pageshow', refreshPreference)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshPreference()
  })
}

// This is for authored HTML at startup. React and interactive views use t().
export function localizeDocument(locale, t, root = document.documentElement) {
  document.documentElement.lang = locale
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  for (let node; (node = walker.nextNode());) {
    const parent = node.parentElement
    if (parent?.closest('script, style, [data-language-toggle]')) continue
    if (parent?.closest('code, pre') && !parent.closest('[data-request-template]')) continue
    const raw = node.textContent
    const key = raw.trim().replace(/\s+/g, ' ')
    const value = t(key)
    if (value !== key) node.textContent = raw.replace(/\S[\s\S]*\S|\S/, () => value)
  }
  for (const element of root.querySelectorAll('[aria-label], [title], [alt], [placeholder], meta[name="description"]')) {
    for (const name of ['aria-label', 'title', 'alt', 'placeholder', 'content']) {
      const key = element.getAttribute(name)
      if (key) element.setAttribute(name, t(key.trim().replace(/\s+/g, ' ')))
    }
  }
}
