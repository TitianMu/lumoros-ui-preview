const groupSelector = '[data-review-reveal-group]'
const itemSelector = '[data-review-reveal]'
const fixedSurfaces = '.masthead, .twin-hero, .site-footer, [data-glass-header]'

function startReveal() {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  if (reducedMotion?.matches || typeof IntersectionObserver !== 'function') return

  const byGroup = new Map()
  for (const group of document.querySelectorAll(groupSelector)) {
    if (group.closest(fixedSurfaces)) continue
    const items = [...group.querySelectorAll(itemSelector)].filter((item) => (
      item.closest(groupSelector) === group && !item.closest(fixedSurfaces)
    ))
    if (items.length === 0 && !group.querySelector(groupSelector)) items.push(group)
    if (items.length > 0) byGroup.set(group, items)
  }
  const items = [...byGroup.values()].flat().sort((first, second) => (
    first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
  ))
  if (items.length === 0) return
  const orders = new Map(items.map((item, index) => [item, index]))
  const observer = new IntersectionObserver((entries) => {
    const entering = entries
      .filter(({ isIntersecting, target }) => isIntersecting && target.dataset.reviewRevealState === 'pending')
      .map(({ target }) => target)
      .sort((first, second) => orders.get(first) - orders.get(second))
    entering.forEach((item, index) => {
      item.dataset.reviewRevealStep = String(Math.min(index, 4))
      item.dataset.reviewRevealState = 'entered'
      observer.unobserve(item)
    })
  }, { rootMargin: '0px 0px -4% 0px', threshold: 0.05 })

  function showImmediately(item) {
    item.dataset.reviewRevealState = 'instant'
    observer.unobserve(item)
  }

  function showSection(element) {
    if (!(element instanceof Element)) return
    let group = element.closest(groupSelector)
    while (group) {
      byGroup.get(group)?.forEach(showImmediately)
      group = group.parentElement?.closest(groupSelector)
    }
  }

  function showAnchor() {
    if (!location.hash) return
    let id
    try {
      id = decodeURIComponent(location.hash.slice(1))
    } catch {
      return
    }
    showSection(document.getElementById(id))
  }

  for (const item of items) {
    const box = item.getBoundingClientRect()
    if (!box.height || !box.width || (box.bottom > 0 && box.top < window.innerHeight)) {
      showImmediately(item)
    } else {
      item.dataset.reviewRevealState = 'pending'
      observer.observe(item)
    }
  }
  showAnchor()
  showSection(document.activeElement)
  document.addEventListener('focusin', (event) => showSection(event.target))
  window.addEventListener('hashchange', showAnchor)
  window.addEventListener('pageshow', showAnchor)
  reducedMotion?.addEventListener?.('change', (event) => {
    if (event.matches) items.forEach(showImmediately)
  })
}

startReveal()
