// Theme, language, the two pictures. Everything on the page can be read without this file.
const root = document.documentElement
const keep = (key, value) => { try { localStorage.setItem(key, value) } catch { /* private window: not remembered */ } }

for (const button of document.querySelectorAll('[data-theme-switch]')) {
  const say = () => button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'))
  say()
  button.addEventListener('click', () => {
    root.classList.add('shift')
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    document.querySelector('meta[name=theme-color]').content = root.dataset.theme === 'dark' ? '#0b0d0c' : '#f2f3f1'
    keep('theme', root.dataset.theme)
    say()
    setTimeout(() => root.classList.remove('shift'), 600)
  })
}

const lang = document.querySelector('.lang')
for (const link of lang?.querySelectorAll('a') ?? []) link.addEventListener('click', () => keep('lang', link.lang))
addEventListener('pointerdown', (e) => { if (lang?.open && !lang.contains(e.target)) lang.open = false })
addEventListener('keydown', (e) => { if (e.key === 'Escape' && lang?.open) { lang.open = false; lang.querySelector('summary').focus() } })

const city = document.querySelector('[data-city]')
if (city) import('./city.js?681676f1').then(({ startCity }) => startCity(city))
// on a phone the lower menu comes when the first screen's own buttons are gone
const dock = document.querySelector('.dock')
if (city && dock) new IntersectionObserver(([entry]) => { dock.toggleAttribute('data-away', entry.isIntersecting); dock.inert = entry.isIntersecting }).observe(city.querySelector('.go'))
const desk = document.querySelector('[data-desk]')
if (desk) new IntersectionObserver(([entry], watcher) => {
  if (!entry.isIntersecting) return
  watcher.disconnect()
  import('./desk.js?681676f1').then(({ startDesk }) => startDesk(desk))
}, { rootMargin: '600px' }).observe(desk)

document.querySelector('[data-print]')?.addEventListener('click', () => print())

// the light over the CV's paper goes with the mouse and shows the watermark
const paper = document.querySelector('.cv')
if (paper && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  let at = null, goal = null, frame = 0
  const go = () => {
    at = at.map((v, i) => v + (goal[i] - v) * 0.12)
    paper.style.setProperty('--x', `${at[0]}px`)
    paper.style.setProperty('--y', `${at[1]}px`)
    frame = Math.abs(goal[0] - at[0]) + Math.abs(goal[1] - at[1]) > 0.5 ? requestAnimationFrame(go) : 0
  }
  paper.addEventListener('pointermove', (e) => {
    const box = paper.getBoundingClientRect()
    goal = [e.clientX - box.left, e.clientY - box.top]
    if (!paper.classList.contains('lit')) at = [...goal]
    paper.classList.add('lit')
    if (!frame) frame = requestAnimationFrame(go)
  }, { passive: true })
  paper.addEventListener('pointerleave', () => paper.classList.remove('lit'))
}
