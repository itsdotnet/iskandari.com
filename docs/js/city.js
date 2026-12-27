// The living city on the first screen: Tashkent at the hour it really is there, and four of my programs at work on one street.
import { Paint, clamp, lightAt, mixHex, seeded, sunHours, tashkentNow } from './pixel.js?eeff072f'
import { DESK, GATE, HALL, PLACES, WORLD, farHouses, landmarks, mountains, street } from './street.js?eeff072f'

const REF = 244 // the place on the street that stands in the middle on a wide screen
const STAGES = [['aytpos', 6.5], ['xatla', 6.5], ['karvon', 8], ['deskpilot', 6.5], ['me', 6.5]]
const LOOP = STAGES.reduce((sum, [, s]) => sum + s, 0)
const TRUCK = { rest: 62, stop: 478, w: 52 }
const OK = '#3ddc97'
const NO = '#ff6b5e'

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)
const between = (t, a, b) => clamp((t - a) / (b - a))

/* ---------- what moves ---------- */

const person = (light, { hair = '#2a2018', skin = '#e2ab82', top = '#3f6fb5', legs = '#2b3447' }, step) => {
  const p = new Paint(7, 12, light)
  p.r(2, 0, 4, 2, hair).r(2, 2, 3, 2, skin).r(1, 1, 1, 2, hair).r(1, 4, 5, 4, top)
  if (step === 1) p.r(1, 8, 2, 3, legs).r(4, 8, 2, 4, legs).r(0, 11, 2, 1, '#1a1f2b').r(0, 5, 1, 2, top)
  else if (step === 2) p.r(1, 8, 2, 4, legs).r(4, 8, 2, 3, legs).r(5, 11, 2, 1, '#1a1f2b').r(6, 5, 1, 2, top)
  else p.r(2, 8, 3, 4, legs)
  return p.canvas
}

const wheels = (p, at, y, size = 5) => at.forEach((x) => p.r(x, y, size, size, '#171c27').r(x + 1, y + 1, size - 2, size - 2, '#3a4356').r(x + 2, y + 2, size - 4, size - 4, '#aeb8c6'))

const truck = (light) => {
  const p = new Paint(TRUCK.w, 21, light)
  p.r(0, 1, 36, 15, '#f4f7fb').r(0, 1, 36, 1, '#ffffff').r(0, 13, 36, 3, '#1f5fd0').r(35, 1, 1, 15, '#c4cfdd')
  p.text(3, 5, 'KARVON', light.dark > 0.75 ? '#9cc0ff' : '#1f5fd0')
  p.r(37, 4, 11, 12, '#1f5fd0').r(48, 8, 3, 8, '#1f5fd0').r(41, 6, 7, 5, '#bfe0f5').r(48, 8, 1, 3, '#bfe0f5').r(37, 4, 11, 1, '#4a86ea').r(37, 13, 14, 1, '#174aa5')
  p.r(0, 16, 51, 1, '#2b3447').e(50, 12, 2, 2, '#fff3cf').e(0, 14, 1, 2, '#ff5a4c')
  wheels(p, [5, 11, 41], 15, 6)
  return p.canvas
}

const cars = (light) => ({
  cobalt: (() => {
    const p = new Paint(28, 11, light)
    p.r(1, 4, 26, 5, '#eef1f5').r(6, 0, 14, 5, '#eef1f5').r(8, 1, 5, 3, '#34435a').r(14, 1, 5, 3, '#34435a').r(1, 7, 26, 1, '#b7c0cc').e(26, 5, 1, 2, '#fff3cf').e(1, 5, 1, 2, '#ff5a4c')
    wheels(p, [4, 19], 6)
    return p.canvas
  })(),
  damas: (() => {
    const p = new Paint(24, 15, light)
    p.r(1, 0, 20, 12, '#eef1f5').r(21, 5, 2, 7, '#eef1f5').r(3, 2, 5, 4, '#34435a').r(9, 2, 5, 4, '#34435a').r(16, 2, 5, 4, '#34435a').r(1, 9, 22, 1, '#b7c0cc').e(22, 8, 1, 2, '#fff3cf').e(1, 8, 1, 2, '#ff5a4c')
    wheels(p, [3, 16], 10)
    return p.canvas
  })(),
  matiz: (() => {
    const p = new Paint(20, 11, light)
    p.r(1, 4, 18, 5, '#e8b21c').r(4, 0, 11, 5, '#e8b21c').r(5, 1, 4, 3, '#34435a').r(10, 1, 4, 3, '#34435a').e(18, 5, 1, 2, '#fff3cf').e(1, 5, 1, 2, '#ff5a4c')
    wheels(p, [3, 12], 6)
    return p.canvas
  })(),
  bus: (() => {
    const p = new Paint(58, 19, light)
    p.r(0, 0, 57, 15, '#2f9a6a').r(0, 0, 57, 1, '#5cc191').r(0, 11, 57, 2, '#f1f4f8')
    for (let x = 3; x < 50; x += 8) light.dark > 0.3 ? p.e(x, 3, 6, 6, '#ffe7ad') : p.r(x, 3, 6, 6, '#bfe0f5')
    p.r(51, 2, 5, 8, '#bfe0f5').e(56, 12, 1, 2, '#fff3cf').e(0, 12, 1, 2, '#ff5a4c')
    wheels(p, [8, 42], 13, 6)
    return p.canvas
  })(),
})

const flipped = (canvas) => {
  const c = document.createElement('canvas')
  c.width = canvas.width
  c.height = canvas.height
  const ctx = c.getContext('2d')
  ctx.scale(-1, 1)
  ctx.drawImage(canvas, -c.width, 0)
  return c
}

/* ---------- the scene ---------- */

export const startCity = (root) => {
  const canvas = root.querySelector('canvas')
  const ctx = canvas.getContext('2d', { alpha: false })
  const slider = root.querySelector('[data-hour]')
  const clock = root.querySelector('[data-clock]')
  const nowButton = root.querySelector('[data-now]')
  const pauseButton = root.querySelector('[data-pause]')
  const captions = new Map([...root.querySelectorAll('[data-stage]')].map((el) => [el.dataset.stage, el]))
  const hits = [...root.querySelectorAll('[data-place]')]
  const bar = root.querySelector('[data-bar]')
  const words = root.querySelector('.city-text')
  const calm = matchMedia('(prefers-reduced-motion: reduce)')

  const stars = (() => {
    const rnd = seeded(12)
    return Array.from({ length: 90 }, () => ({ x: rnd(), y: rnd() ** 1.3 * 0.7, s: rnd(), big: rnd() < 0.12 }))
  })()
  const traffic = [
    { kind: 'cobalt', lane: 0, x: 420, v: 34 }, { kind: 'bus', lane: 0, x: 90, v: 24 }, { kind: 'matiz', lane: 0, x: 700, v: 38, day: true },
    { kind: 'damas', lane: 1, x: -260, v: 36 }, { kind: 'cobalt', lane: 1, x: -620, v: 42, day: true },
  ]
  const walkers = [
    { x: 20, v: 6, look: { top: '#c4512f' }, day: true }, { x: 330, v: -5, look: { top: '#4f9a5e', hair: '#5b3a22' } },
    { x: 520, v: -7, look: { top: '#8a5bb0' }, day: true }, { x: 180, v: 5.5, look: { top: '#e8e2d4', legs: '#5b4a3a' }, day: true },
  ]

  let view = { w: 1, h: 1, k: 1, s: 1 }
  let quiet = { x: 0, y: 0 } // no stars behind the text
  let street0 = 1 // the street line, in blocks from the top
  let light, hour, month
  let layers = null
  let art = null
  let still = null // the unmoving part, already enlarged
  let cam = REF
  let chosen = null // minutes picked by the visitor
  let clockAt = -1
  let time = 0
  let last = 0
  let playing = !calm.matches
  let visible = true
  let frame = 0
  let stageName = ''

  const follows = () => view.w < 440
  const at = (x, depth = 1) => x - REF + (REF - cam) * depth + view.w / 2

  /* ----- painting what stands still ----- */

  const repaint = () => {
    const date = tashkentNow()
    const minutes = chosen ?? date.getUTCHours() * 60 + date.getUTCMinutes()
    hour = minutes / 60
    month = date.getUTCMonth()
    light = lightAt(hour, sunHours(date))
    clockAt = minutes

    const sky = new Paint(view.w, view.h, light).sky(light.sky, street0 - 6)
    const wide = view.w + 80
    const hills = new Paint(wide, street0 + 2, light)
    mountains(hills, street0 + 2)
    const haze = hills.ctx.createLinearGradient(0, street0 - 60, 0, street0)
    haze.addColorStop(0, 'rgba(255,255,255,0)')
    haze.addColorStop(1, `rgba(${light.sky[2].map(Math.round).join()},.62)`)
    hills.ctx.globalCompositeOperation = 'source-atop'
    hills.ctx.fillStyle = haze
    hills.ctx.fillRect(0, 0, wide, street0 + 2)
    const far = new Paint(wide, street0 + 2, light)
    farHouses(far, street0 + 2, hour)
    far.ctx.globalCompositeOperation = 'source-atop'
    far.ctx.fillStyle = `rgba(${light.sky[2].map(Math.round).join()},.22)`
    far.ctx.fillRect(0, 0, wide, street0 + 2)
    const seen = new Paint(620, street0 + 2, light)
    landmarks(seen, street0 + 2, hour)
    const front = new Paint(WORLD.to - WORLD.from, view.h, light)
    front.ctx.translate(-WORLD.from, 0)
    street(front, street0, hour, month)
    layers = { sky: sky.canvas, hills: hills.canvas, far: far.canvas, seen: seen.canvas, front: front.canvas }

    const make = cars(light)
    art = {
      truck: truck(light),
      cars: Object.fromEntries(Object.entries(make).map(([k, c]) => [k, [flipped(c), c]])),
      walkers: walkers.map(({ look }) => [1, 0, 2, 0].map((step) => person(light, look, step))),
      buyer: [1, 0, 2, 0].map((step) => person(light, { top: '#d98b2b', hair: '#1f1a16' }, step)),
      worker: [1, 0, 2, 0].map((step) => person({ lit: [1, 1, 1] }, { top: '#1f3b73', hair: '#1f1a16', legs: '#3a4356' }, step)),
      seller: person({ lit: [1, 1, 1] }, { top: '#17231f', hair: '#1f1a16' }, 0),
    }
    still = null
  }

  const put = (g, image, x, y, w = image.width, h = image.height) => g.drawImage(image, Math.round(x * view.k), Math.round(y * view.k), Math.round(w * view.k), Math.round(h * view.k))

  const paintStill = (g) => {
    g.imageSmoothingEnabled = false
    put(g, layers.sky, 0, 0)
    heaven(g)
    put(g, layers.hills, -40 + (REF - cam) * 0.05, 0)
    put(g, layers.far, -40 + (REF - cam) * 0.16, 0)
    put(g, layers.seen, at(0, 0.6), 0)
    put(g, layers.front, at(WORLD.from), 0)
  }

  const heaven = (g) => {
    const { rise, set } = sunHours(tashkentNow())
    const day = hour > rise - 0.4 && hour < set + 0.4
    const t = day ? between(hour, rise - 0.4, set + 0.4) : ((hour - set - 0.4 + 24) % 24) / (24 - (set - rise) - 0.8)
    const phone = follows()
    const x = phone ? view.w - 24 : view.w * (0.56 + t * 0.4) // on a phone it hangs under the words, never behind them
    const low = street0 - 62
    const high = phone ? quiet.y + 10 : view.h * 0.1
    const y = phone ? high : high + (low - high) * Math.abs(t * 2 - 1) ** 2.2
    const disc = (cx, cy, r, hex, alpha = 1) => {
      g.fillStyle = hex
      g.globalAlpha = alpha
      for (let i = -r; i <= r; i++) {
        const half = Math.round(Math.sqrt(r * r + r * 0.6 - i * i))
        g.fillRect(Math.round((cx - half) * view.k), Math.round((cy + i) * view.k), half * 2 * view.k, view.k + 0.5)
      }
      g.globalAlpha = 1
    }
    const cx = Math.round(x)
    const cy = Math.round(y)
    if (day) {
      const warm = clamp(light.dark * 2)
      disc(cx, cy, 15, '#ffe9b0', 0.1)
      disc(cx, cy, 11, '#ffe9b0', 0.16)
      disc(cx, cy, 7, mixHex('#fff3c4', '#ffb26b', warm))
    } else {
      disc(cx, cy, 13, '#cfe0ff', 0.06)
      disc(cx, cy, 6, '#f3f0dc')
      g.fillStyle = '#d5d2bd'
      for (const [dx, dy, w, h] of [[-3, -2, 2, 2], [1, 1, 3, 2], [-2, 3, 2, 1], [2, -4, 1, 1]]) g.fillRect((cx + dx) * view.k, (cy + dy) * view.k, w * view.k, h * view.k)
    }
  }

  /* ----- painting what moves ----- */

  const dot = (x, y, w, h, hex, alpha = 1) => {
    ctx.globalAlpha = alpha
    ctx.fillStyle = hex
    ctx.fillRect(Math.round(at(x) * view.k), Math.round((street0 + y) * view.k), Math.round(w * view.k), Math.round(h * view.k))
    ctx.globalAlpha = 1
  }
  const thing = (image, x, y) => put(ctx, image, at(x), street0 + y)

  const tick = (x, y, hex = OK) => [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]].forEach(([dx, dy]) => dot(x + dx, y + dy - 1, 1, 2, hex))
  const cross = (x, y) => [0, 1, 2, 3, 4].forEach((i) => { dot(x + i, y + i, 1, 1, NO); dot(x + 4 - i, y + i, 1, 1, NO) })

  /** A speech bubble that pops up over a roof; `show` goes from 0 to 1. */
  const bubble = (x, y, w, h, show, inside) => {
    if (show <= 0) return
    const lift = (1 - ease(show)) * 5
    ctx.save()
    ctx.globalAlpha = show
    const top = y - h - 5 + lift
    const box = (dx, dy, bw, bh) => {
      ctx.fillStyle = '#fff'
      ctx.fillRect(Math.round(at(x - w / 2 + dx) * view.k), Math.round((street0 + top + dy) * view.k), Math.round(bw * view.k), Math.round(bh * view.k))
    }
    box(2, 0, w - 4, h)
    box(0, 2, w, h - 4)
    box(1, 1, w - 2, h - 2)
    box(w / 2 - 2, h, 5, 1)
    box(w / 2 - 1, h + 1, 3, 1)
    box(w / 2, h + 2, 1, 1)
    ctx.restore()
    if (show > 0.6) inside(x - w / 2, top)
  }

  const pointer = (place, t) => {
    const { x, top } = PLACES[place]
    const y = -top - 9 + Math.sin(t * 4) * 1.5
    for (let i = 0; i < 4; i++) dot(x - 3 + i, y + i, 7 - i * 2, 1.2, '#ffc21a')
  }

  const pop = (t, a, b) => Math.min(between(t, a, a + 0.25), 1 - between(t, b, b + 0.25))

  const shop = (t) => {
    const l = PLACES.aytpos.left
    thing(art.seller, l + 48, -25)
    dot(l + 38, -13, 20, 7, '#8a6b45'); dot(l + 38, -14, 20, 1, '#b98f5c'); dot(l + 40, -18, 6, 4, '#17231f'); dot(l + 41, -17, 4, 2, '#ffc21a')
    if (t < 0) return
    if (t < 1.9) thing(art.buyer[Math.floor(t * 7) % 4], l + 100 - ease(between(t, 0, 1.9)) * 31, -12)
    bubble(l + 45, -PLACES.aytpos.top, 30, 14, pop(t, 1.7, 3.4), (x, y) => { // said aloud
      dot(x + 5, y + 2, 3, 6, '#17231f'); dot(x + 4, y + 6, 1, 2, '#17231f'); dot(x + 8, y + 6, 1, 2, '#17231f'); dot(x + 5, y + 9, 3, 1, '#17231f'); dot(x + 6, y + 9, 1, 3, '#17231f')
      for (let i = 0; i < 6; i++) { const v = 2 + Math.abs(Math.sin(t * 9 + i * 1.3)) * 7; dot(x + 12 + i * 2.5, y + 7 - v / 2, 1.5, v, '#e0a100') }
    })
    bubble(l + 45, -PLACES.aytpos.top, 30, 20, pop(t, 3.8, 6.1), (x, y) => { // the receipt fills itself
      const row = (i, w) => dot(x + 5, y + 4 + i * 4, w * between(t, 4 + i * 0.3, 4.3 + i * 0.3), 1.5, i === 3 ? '#17231f' : '#8b95a3')
      row(0, 11); row(1, 9); row(2, 12)
      if (t > 5) tick(x + 20, y + 6)
    })
  }

  const store = (t, idle) => {
    const g = GATE
    const cell = (i) => ({ x: g.x + 3 + (i % 5) * 12, y: g.y + 5 + Math.floor(i / 5) * 8 })
    const colours = ['#c98a4b', '#b5743a', '#d9a05f', '#5f8fbf', '#c4512f', '#e5e0d2']
    for (let i = 0; i < 15; i++) {
      const c = cell(i)
      dot(c.x, c.y + 6, 11, 1, '#22324f')
      dot(c.x + 1, c.y + 1 + (i % 3 === 1 ? 1 : 0), 4, 5 - (i % 3 === 1 ? 1 : 0), colours[(i * 5) % 6])
      dot(c.x + 6, c.y + 2, 4, 4, colours[(i * 7 + 2) % 6])
    }
    for (let i = 0; i < 6; i++) dot(g.x + 2 + i * 12, g.y + 4, 1, 27, '#22324f')
    const path = [1, 7, 3]
    const n = Math.min(2, Math.floor(Math.max(0, t) / 1.9))
    const from = cell(path[Math.max(0, n - 1)]).x
    const to = cell(path[n]).x
    const part = t < 0 ? 1 : ease(between(t - n * 1.9, 0, 0.7))
    const x = t < 0 ? 40 + Math.sin(idle * 0.3) * 18 : from + (to - from) * part
    const walking = t < 0 ? Math.abs(Math.cos(idle * 0.3)) > 0.25 : part < 1 && n > 0
    if (t >= 0) path.forEach((i, at) => {
      if (t < at * 1.9 + 1.2) return
      const c = cell(i)
      dot(c.x, c.y, 11, 7, OK, 0.5)
      tick(c.x + 2, c.y)
    })
    thing(art.worker[walking ? Math.floor(idle * 7) % 4 : 1], x, -12)
    dot(x + 6, -8, 2, 3, '#0e1728'); dot(x + 6, -8, 1, 2, '#9fe8ff')
    if (t >= 0 && t - n * 1.9 > 0.7 && t - n * 1.9 < 1.25) {
      const c = cell(path[n])
      dot(c.x + 1, c.y + ((t * 26) % 6), 9, 1, '#ff3b30')
      dot(c.x, c.y, 11, 6, '#ff3b30', 0.18)
    }
    bubble(PLACES.xatla.x, -PLACES.xatla.top, 26, 14, pop(t, 5.6, 6.2), (bx, by) => { dot(bx + 4, by + 5, 8, 1.5, '#8b95a3'); dot(bx + 4, by + 8, 6, 1.5, '#8b95a3'); tick(bx + 15, by + 4) })
  }

  const hall = (t, idle) => {
    const h = HALL
    // the belt, the gate over it and the clerk who never sleeps
    dot(h.x, h.y + 14, h.w, 2, '#27344c')
    for (let i = 0; i < 9; i++) dot(h.x + ((i * 8 + idle * 7) % h.w), h.y + 14, 2, 1, '#5b6d8c')
    const gate = h.x + 34
    for (let i = 0; i < 4; i++) {
      const x = ((i * 18 + idle * 7) % (h.w + 10)) - 8
      if (x < 1 || x > h.w - 9) continue
      dot(h.x + x, h.y + 7, 8, 7, '#c98a4b'); dot(h.x + x, h.y + 7, 8, 1, '#e0ab72'); dot(h.x + x + 3, h.y + 7, 2, 7, '#b5743a')
      if (h.x + x > gate - 1) {
        const bad = Math.floor((i * 18 + idle * 7) / (h.w + 10)) % 3 === i % 3
        dot(h.x + x + 1, h.y - 0.5, 7, 7, '#ffffff', 0.9)
        bad ? cross(h.x + x + 2, h.y + 1) : tick(h.x + x + 1, h.y, '#0f9d63')
      }
    }
    dot(gate - 5, h.y + 1, 10, 6, '#22324f'); dot(gate - 5, h.y + 6, 2, 8, '#22324f'); dot(gate + 3, h.y + 6, 2, 8, '#22324f')
    const blink = Math.sin(idle * 1.7) > 0.96
    if (!blink) { dot(gate - 3, h.y + 3, 2, 2, '#7ee0b8'); dot(gate + 1, h.y + 3, 2, 2, '#7ee0b8') }
    // servers above
    const l = PLACES.deskpilot.left
    for (const [row, y] of [-60, -46].entries()) for (let c = 0; c < 8; c++) for (let i = 0; i < 4; i++) {
      const on = Math.sin(idle * (1.4 + ((c * 7 + i * 3 + row) % 5) * 0.8) + c * 2.1 + i * 1.3 + row) > -0.2
      dot(l + 7 + c * 8, y + 3 + i * 2, 1, 1, on ? (c * 3 + i + row) % 11 === 0 ? '#ffc21a' : OK : '#16324a')
      dot(l + 9 + c * 8, y + 3 + i * 2, 2, 1, '#3b4d70')
    }
    bubble(PLACES.deskpilot.x, -PLACES.deskpilot.top, 32, 20, pop(t, 1.2, 5.9), (x, y) => { // the report in Telegram
      dot(x + 4, y + 3, 2, 1.5, '#0f9d63'); dot(x + 8, y + 3, 14 * between(t, 1.6, 2), 1.5, '#8b95a3')
      dot(x + 4, y + 7, 2, 1.5, NO); dot(x + 8, y + 7, 18 * between(t, 2.1, 2.5), 1.5, '#8b95a3')
      dot(x + 4, y + 11, 2, 1.5, '#0f9d63'); dot(x + 8, y + 11, 11 * between(t, 2.6, 3), 1.5, '#8b95a3')
      if (t > 3.2) { dot(x + 4, y + 14.5, 9, 3, '#0f9d63'); dot(x + 14, y + 15, 12, 1.5, '#c5ccd6') }
    })
  }

  const flat = (t, idle) => { // my window
    const { x, y, w, h } = DESK
    const night = light.dark > 0.3
    dot(x - 1, y - 1, w + 2, h + 2, '#f1ead9')
    dot(x, y, w, h, night ? '#40306a' : '#7f97ad')
    if (night) { dot(x, y, w, h, '#ffb861', 0.2); dot(x + 1, y + 1, 3, 2, '#ffe7ad'); dot(x + 2, y + 3, 1, 6, '#c9a46a') }
    dot(x + 14, y + 3, 6, 5, '#0e1728') // screen, from the side of the street
    const lines = 3
    for (let i = 0; i < lines; i++) dot(x + 15, y + 4 + i, 1 + ((Math.floor(idle * 3) + i * 2) % 4), 1, i === 1 ? '#ffc21a' : OK)
    dot(x + 16, y + 8, 2, 1, '#0e1728')
    dot(x + 10, y + 9, 13, 1, '#b98f5c')
    const nod = Math.sin(idle * 2.3) > 0.86 ? 1 : 0
    dot(x + 6, y + 2 + nod, 4, 2, '#1f1a16'); dot(x + 7, y + 4 + nod, 3, 2, '#e2ab82'); dot(x + 6, y + 4 + nod, 1, 1, '#1f1a16')
    dot(x + 5, y + 6 + nod, 5, 6 - nod, '#f1f4f8')
    dot(x + 10, y + 7 + (Math.floor(idle * 8) % 2), 2, 1, '#e2ab82')
    dot(x + w / 2, y, 0.6, h, '#f1ead9', 0.6)
    if (night) dot(x - 3, y - 3, w + 6, h + 6, '#8ff0c4', 0.05 + 0.03 * Math.sin(idle * 5))
    bubble(x + w / 2, y - 1, 36, 13, pop(t, 0.4, 6), (bx, by) => {
      const done = between(t, 0.9, 4.2)
      dot(bx + 4, by + 5, 28, 3, '#dfe4ea')
      if (done < 1) dot(bx + 4, by + 5, 28 * done, 3, '#0f9d63')
      else { dot(bx + 4, by + 2, 28, 9, '#ffffff'); tick(bx + 14, by + 4, '#0f9d63') }
    })
    if (t > 4.2 && t < 5.6) for (let i = 0; i < 14; i++) { // it is live
      const a = i * 2.4
      const f = t - 4.2
      dot(x + w / 2 + Math.cos(a) * f * (12 + (i % 4) * 5), y - 9 + Math.sin(a) * f * 11 + f * f * 13, 1.3, 1.3, [OK, '#ffc21a', '#6fd3ff', '#ff8fb0'][i % 4], 1 - f / 1.4)
    }
  }

  const truckAt = (name, t) => {
    if (name === 'karvon') {
      if (t < 1) return TRUCK.rest
      if (t < 5) return TRUCK.rest + (TRUCK.stop - TRUCK.rest) * ease(between(t, 1, 5))
      return t < 6.6 ? TRUCK.stop : TRUCK.stop + ease(between(t, 6.6, 9.2)) * 460
    }
    if (name === 'deskpilot') return 900
    if (name === 'me') return -330 + (TRUCK.rest + 330) * (1 - (1 - between(t, 1, 5.4)) ** 2)
    return TRUCK.rest
  }

  const road = (name, t, idle) => {
    const late = hour < 6 || hour > 23
    for (const lane of [0, 1]) {
      for (const car of traffic) {
        if (car.lane !== lane || (car.day && late)) continue
        const image = art.cars[car.kind][lane]
        const span = WORLD.to - WORLD.from + 360
        let x = lane ? ((car.x + idle * car.v + 900) % span) + WORLD.from - 180 : span - ((car.x + idle * car.v) % span) + WORLD.from - 180
        if (lane) { // nobody drives through the truck
          const front = truckAt(name, t)
          if (x + image.width > front - 8 && x < front + TRUCK.w + 8) x = front - image.width - 8
        }
        beams(x, image, lane, lane ? 26 : 14)
        thing(image, x, (lane ? 26 : 14) - image.height)
      }
      if (lane) {
        const x = truckAt(name, t)
        const shake = name === 'karvon' && t > 1 && t < 5 ? Math.round(Math.sin(idle * 22) * 0.5 + 0.5) / view.k : 0
        beams(x, art.truck, 1, 28)
        thing(art.truck, x, 7 + shake)
        if (name === 'karvon') {
          if (t < 1) for (let i = 0; i < 2; i++) { const f = between(t, i * 0.4, 0.5 + i * 0.4); if (f > 0 && f < 1) dot(x - 4 + f * 8, -7 + f * 15 - Math.sin(f * 3.14) * 9, 6, 5, '#c98a4b') }
          if (t < 6.7) { // the pin over it
            const y = 7 - 14 - Math.abs(Math.sin(idle * 3)) * 2
            dot(x + 21, y, 9, 7, '#1f5fd0'); dot(x + 22, y - 1, 7, 9, '#1f5fd0'); dot(x + 24, y + 8, 3, 2, '#1f5fd0'); dot(x + 25, y + 10, 1, 1.5, '#1f5fd0')
            if (t > 5) tick(x + 22, y + 0.5, '#ffffff'); else dot(x + 24, y + 2, 3, 3, '#ffffff')
          }
        }
      }
    }
  }

  const beams = (x, image, lane, y) => {
    if (light.dark < 0.4) return
    const front = lane ? x + image.width - 1 : x + 1
    for (let i = 0; i < 6; i++) dot(lane ? front + i * 4 : front - i * 4 - 4, y - 8 + i * 0.5, 4, 3 + i, '#ffeeb8', 0.24 - i * 0.036)
  }

  const draw = () => {
    if (!layers) return
    if (follows()) paintStill(ctx)
    else {
      if (!still) {
        still = document.createElement('canvas')
        still.width = canvas.width
        still.height = canvas.height
        paintStill(still.getContext('2d'))
      }
      ctx.drawImage(still, 0, 0)
      ctx.imageSmoothingEnabled = false
    }
    const starry = clamp((light.dark - 0.5) * 2)
    if (starry > 0) for (const s of stars) {
      if (s.x * view.w < quiet.x && s.y * (street0 - 74) < quiet.y) continue
      const size = s.big ? 1.4 : 1
      ctx.globalAlpha = starry * (0.35 + 0.65 * Math.abs(Math.sin(time * (0.4 + s.s) + s.s * 40))) * (1 - s.y)
      ctx.fillStyle = s.s > 0.8 ? '#ffe7c4' : '#dfeaff'
      ctx.fillRect(Math.round(s.x * view.w) * view.k, Math.round(s.y * (street0 - 74)) * view.k, Math.ceil(size * view.k), Math.ceil(size * view.k))
    }
    ctx.globalAlpha = 1
    // which story is on
    let t = time % LOOP
    let name = STAGES[0][0]
    for (const [n, length] of STAGES) { name = n; if (t < length) break; t -= length }
    if (name !== stageName) {
      stageName = name
      captions.forEach((el, key) => el.toggleAttribute('data-on', key === name))
    }
    const goal = !follows() ? REF : name === 'karvon' ? clamp(truckAt(name, t) + 26, 90, 470) : PLACES[name].x
    cam += (goal - cam) * (playing ? 0.045 : 1)
    if (Math.abs(goal - cam) < 0.05) cam = goal

    // red lamps on the television tower
    if (light.dark > 0.3) for (const y of [-131, -78, -43]) { ctx.globalAlpha = 0.35 + 0.65 * (Math.sin(time * 2.4) > 0 ? 1 : 0); ctx.fillStyle = '#ff4a3d'; ctx.fillRect(Math.round((at(0, 0.6) + 458) * view.k), Math.round((street0 + 2 + y) * view.k), view.k, view.k * 1.5) }
    ctx.globalAlpha = 1
    const when = (n) => (n === name ? t : -1)
    store(when('xatla'), time)
    shop(when('aytpos'))
    flat(when('me'), time)
    hall(when('deskpilot'), time)
    walkers.forEach((w, i) => {
      if (w.day && (hour < 7 || hour > 22.5)) return
      const span = 620
      const x = (((w.x + time * w.v) % span) + span) % span - 60
      const image = art.walkers[i][Math.floor(time * 6 + i) % 4]
      thing(w.v < 0 ? (image.back ??= flipped(image)) : image, x, -8)
    })
    road(name, t, time)
    if (PLACES[name] && t > 0.1 && t < 0.4 + (name === 'aytpos' ? 1.2 : name === 'xatla' ? 5 : name === 'deskpilot' ? 0.7 : 0)) pointer(name, time)
    if (follows() || !hits.placed) placeHits()
  }

  /** The houses can be pressed: links lie over them. */
  const placeHits = () => {
    for (const el of hits) {
      const place = PLACES[el.dataset.place]
      const x = at(place.left) * view.s
      Object.assign(el.style, { transform: `translate(${x}px, ${(street0 - place.top) * view.s}px)`, width: `${(place.right - place.left) * view.s}px`, height: `${place.top * view.s}px` })
      el.tabIndex = x < -40 || x > view.w * view.s - 20 ? -1 : 0
    }
    hits.placed = true
  }

  /* ----- time, size, controls ----- */

  const showClock = () => {
    const text = `${String(Math.floor(clockAt / 60)).padStart(2, '0')}:${String(clockAt % 60).padStart(2, '0')}`
    clock.textContent = text
    slider.value = clockAt
    slider.style.setProperty('--at', clockAt / 1439)
    slider.setAttribute('aria-valuetext', text)
    nowButton.toggleAttribute('data-away', chosen !== null)
  }

  const resize = () => {
    const box = root.getBoundingClientRect()
    if (!box.width) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
    // a wide screen shows the whole street, a narrow one walks along it
    const k = Math.max(1, box.width < 1024 ? Math.round(clamp(box.height / 330, 1.8, 2.4) * dpr) : Math.min(Math.round(clamp(box.height / 214, 2, 3.6) * dpr), Math.floor((box.width * dpr) / 452)))
    const width = Math.round(box.width * dpr)
    const height = Math.round(box.height * dpr)
    if (canvas.width === width && canvas.height === height && view.k === k && layers) return
    canvas.width = width
    canvas.height = height
    view = { k, s: k / dpr, w: width / k, h: height / k }
    street0 = Math.round(view.h - 31 - bar.offsetHeight / view.s)
    const said = words.getBoundingClientRect()
    quiet = { x: (said.right - box.left + 8) / view.s, y: (said.bottom - box.top + 8) / view.s }
    hits.placed = false
    if (!follows()) cam = REF
    repaint()
    draw()
  }

  const step = (now) => {
    frame = requestAnimationFrame(step)
    const passed = clamp((now - last) / 1000, 0, 0.05)
    last = now
    time += passed
    if (chosen === null) {
      const d = tashkentNow()
      if (d.getUTCHours() * 60 + d.getUTCMinutes() !== clockAt) { repaint(); showClock() }
    }
    draw()
  }
  const run = () => {
    cancelAnimationFrame(frame)
    last = performance.now()
    if (playing && visible && !document.hidden) frame = requestAnimationFrame(step)
    else draw()
  }

  slider.addEventListener('input', () => { chosen = Number(slider.value); requestAnimationFrame(() => { repaint(); showClock(); draw() }) })
  nowButton.addEventListener('click', () => { chosen = null; repaint(); showClock(); draw() })
  const showPause = () => { pauseButton.setAttribute('aria-pressed', String(!playing)); pauseButton.setAttribute('aria-label', playing ? pauseButton.dataset.stop : pauseButton.dataset.go) }
  pauseButton.addEventListener('click', () => { playing = !playing; showPause(); run() })
  new ResizeObserver(resize).observe(root)
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() }).observe(root)
  document.addEventListener('visibilitychange', run)

  time = playing ? 0 : 32 // standing still: my window, already deployed
  resize()
  showClock()
  showPause()
  run()
  // for tests: jump to a moment
  root.jump = (seconds, minutes = null) => { time = seconds; chosen = minutes; repaint(); showClock(); for (let i = 0; i < (follows() ? 200 : 1); i++) draw() }
}
