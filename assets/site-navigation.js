const header = document.querySelector('[data-glass-header]')
const dialog = document.querySelector('#site-menu')
const opener = document.querySelector('.menu-toggle')
const closer = document.querySelector('.menu-close')
const controls = document.querySelector('[data-enhanced-controls]')
if (header && dialog && opener && closer && typeof dialog.showModal === 'function') {
  controls.hidden = false
  let scheduled = false
  let frozen = null
  const syncHeader = () => {
    header.toggleAttribute('data-scrolled', window.scrollY > 12)
    scheduled = false
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(syncHeader) }
  }, { passive: true })
  window.addEventListener('pageshow', syncHeader)
  syncHeader()

  function restorePage() {
    opener.setAttribute('aria-expanded', 'false')
    const previous = frozen
    frozen = null
    if (previous) {
      for (const [element, value] of [[document.body, previous.body], [document.documentElement, previous.root]]) {
        if (value === null) element.removeAttribute('style')
        else element.setAttribute('style', value)
      }
      window.scrollTo(previous.x, previous.y)
    }
    opener.focus({ preventScroll: true })
    syncHeader()
  }
  function closeMenu(href) {
    if (!dialog.open) return
    dialog.close()
    // Release synchronously; an older queued close event must not unlock a newly opened menu.
    restorePage()
    if (!href) return
    const url = new URL(href, window.location.href)
    if (url.pathname === window.location.pathname && url.hash) {
      history.pushState(null, '', url.hash)
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
      target?.scrollIntoView()
      target?.setAttribute('tabindex', '-1')
      target?.focus({ preventScroll: true })
    } else window.location.assign(url.href)
  }
  function openMenu() {
    if (dialog.open) { closeMenu(); return }
    frozen = { x: window.scrollX, y: window.scrollY, body: document.body.getAttribute('style'), root: document.documentElement.getAttribute('style') }
    document.documentElement.style.overflow = 'hidden'
    dialog.showModal()
    opener.setAttribute('aria-expanded', 'true')
    closer.focus({ preventScroll: true })
  }
  opener.addEventListener('click', openMenu)
  closer.addEventListener('click', () => closeMenu())
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return
    const items = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(item => item.getClientRects().length)
    const first = items[0], last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  })
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeMenu() })
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect()
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeMenu()
    }
  })
  dialog.addEventListener('close', () => { if (!dialog.open && frozen) restorePage() })
  dialog.querySelectorAll('a').forEach(link => link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    closeMenu(link.getAttribute('href'))
  }))
}
