const strip = document.querySelector('[data-oss-strip]')

if (strip) {
  let shown = null
  let pinned = null
  let hovered = null
  let focused = null

  strip.setAttribute('data-oss-ready', '')

  function show(item) {
    if (item === shown) return
    shown?.removeAttribute('data-oss-open')
    shown?.querySelector('.oss-strip-trigger').setAttribute('aria-expanded', 'false')
    shown = item
    shown?.setAttribute('data-oss-open', '')
    shown?.querySelector('.oss-strip-trigger').setAttribute('aria-expanded', 'true')
  }

  function dismiss() {
    pinned = null
    hovered = null
    focused = null
    show(null)
  }

  strip.addEventListener('pointerover', event => {
    const item = event.target.closest('.oss-strip-item')
    if (event.pointerType !== 'mouse' || !item || item.contains(event.relatedTarget)) return
    hovered = item
    if (pinned !== item) pinned = null
    show(item)
  })

  strip.addEventListener('pointerout', event => {
    const item = event.target.closest('.oss-strip-item')
    if (event.pointerType !== 'mouse' || !item || item.contains(event.relatedTarget)) return
    if (hovered === item) hovered = null
    if (!pinned && shown === item) show(focused)
  })

  strip.addEventListener('focusin', event => {
    const button = event.target.closest('.oss-strip-trigger')
    if (!button?.matches(':focus-visible')) return
    focused = button.closest('.oss-strip-item')
    if (pinned !== focused) pinned = null
    show(focused)
  })

  strip.addEventListener('focusout', event => {
    const item = event.target.closest('.oss-strip-item')
    if (!item || item.contains(event.relatedTarget)) return
    if (focused === item) focused = null
    if (!pinned && shown === item) show(hovered)
  })

  strip.addEventListener('click', event => {
    const button = event.target.closest('.oss-strip-trigger')
    if (!button) return
    const item = button.closest('.oss-strip-item')
    if (pinned === item) {
      dismiss()
      return
    }
    pinned = item
    show(item)
  })

  document.addEventListener('pointerdown', event => {
    if (!strip.contains(event.target)) dismiss()
  })

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss()
  })

  window.addEventListener('pagehide', dismiss)
}
