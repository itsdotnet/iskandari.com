// The picture at the end of the page: the same window, from the inside. Night work, tea and a cat.
import { Paint, clamp, lightAt, seeded, sunHours, tashkentNow } from './pixel.js?c0cefcd2'
import { farHouses } from './street.js?c0cefcd2'

const PANE = { x: 62, y: 16, w: 92, h: 60 }
const OK = '#3ddc97'

const room = (p, a, floor) => { // `a`: where the picture begins, `floor`: the top of the desk
  const { ctx } = p
  const wall = ctx.createLinearGradient(0, 0, 0, p.h)
  wall.addColorStop(0, '#171131')
  wall.addColorStop(1, '#2b1f52')
  ctx.fillStyle = wall
  ctx.fillRect(0, 0, p.w, p.h)
  // the lamp's light on the wall
  for (let r = 64; r > 8; r -= 8) for (let y = -r; y <= r; y += 1) p.e(a + 184 - Math.sqrt(r * r - y * y), floor - 30 + y, Math.sqrt(r * r - y * y) * 2, 1, '#ffb861', 0.022)
  // a suzani on the wall
  const s = { x: a + 8, y: floor - 78, w: 42, h: 54 }
  p.e(s.x, s.y, s.w, s.h, '#7a1f2e').e(s.x + 2, s.y + 2, s.w - 4, s.h - 4, '#efe0c0').e(s.x + 4, s.y + 4, s.w - 8, s.h - 8, '#7a1f2e')
  const ring = (cx, cy, r, hex) => { for (let y = -r; y <= r; y++) { const half = Math.round(Math.sqrt(r * r + r * 0.7 - y * y)); p.e(cx - half, cy + y, half * 2 + 1, 1, hex) } }
  for (const [cx, cy] of [[21, 15], [21, 39]]) { ring(s.x + cx, s.y + cy, 9, '#d98b2b'); ring(s.x + cx, s.y + cy, 7, '#a92f3f'); ring(s.x + cx, s.y + cy, 4, '#efe0c0'); ring(s.x + cx, s.y + cy, 2, '#1f6f86') }
  for (const [cx, cy] of [[8, 27], [33, 27], [8, 8], [33, 8], [8, 46], [33, 46]]) { ring(s.x + cx, s.y + cy, 3, '#1f6f86'); ring(s.x + cx, s.y + cy, 1, '#efe0c0') }
  // the window
  const w = { x: a + PANE.x, y: floor - 92 + PANE.y - 6 }
  p.e(w.x - 4, w.y - 4, PANE.w + 8, PANE.h + 8, '#d9cfe8').e(w.x - 4, w.y - 4, PANE.w + 8, 1, '#ffffff').e(w.x - 7, w.y + PANE.h + 4, PANE.w + 14, 3, '#efe8f7')
  return w
}

const view = (light, hour) => {
  const p = new Paint(PANE.w, PANE.h, light).sky(light.sky, PANE.h - 8)
  farHouses(p, PANE.h, hour)
  const x = 70
  for (let i = 0; i < 16; i++) p.r(x - 1 - (16 - i) * 0.3, PANE.h - i, 1, 1, '#c7d0dc').r(x + 1 + (16 - i) * 0.3, PANE.h - i, 1, 1, '#94a1b4')
  p.r(x, PANE.h - 42, 1, 42, '#c7d0dc').r(x - 2, PANE.h - 28, 5, 2, '#dfe6ee').r(x, PANE.h - 50, 1, 8, '#d8412f')
  if (light.dark > 0.3) {
    p.e(x - 2, PANE.h - 28, 5, 1, '#ffe7ad')
    const rnd = seeded(3)
    for (let i = 0; i < 22; i++) p.e(rnd() * PANE.w, rnd() * 26, 1, 1, '#dfeaff', 0.3 + rnd() * 0.6)
    for (let y = -4; y <= 4; y++) { const half = Math.round(Math.sqrt(18 - y * y)); p.e(18 - half, 12 + y, half * 2, 1, '#f3f0dc') }
  }
  return p.canvas
}

export const startDesk = (root) => {
  const canvas = root.querySelector('canvas')
  const ctx = canvas.getContext('2d', { alpha: false })
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const flakes = (() => { const rnd = seeded(8); return Array.from({ length: 26 }, () => ({ x: rnd(), y: rnd(), v: 5 + rnd() * 6 })) })()
  let still, k, w, h, a, floor, pane, snow
  let time = 0
  let last = 0
  let frame = 0
  let visible = false
  let look = 0

  const paint = () => {
    const date = tashkentNow()
    const hour = date.getUTCHours() + date.getUTCMinutes() / 60
    snow = [11, 0, 1].includes(date.getUTCMonth())
    const p = new Paint(w, h, null)
    pane = room(p, a, floor)
    p.ctx.drawImage(view(lightAt(hour, sunHours(date)), hour), pane.x, pane.y)
    p.e(pane.x + 45, pane.y, 2, PANE.h, '#d9cfe8')
    // the desk
    p.e(0, floor, w, h - floor, '#3d2a4e').e(0, floor, w, 3, '#c08a55').e(0, floor + 3, w, 1, '#8a5d39')
    // the screens' feet and backs
    p.e(a + 92, floor - 6, 14, 6, '#0d1220').e(a + 86, floor - 1, 26, 1, '#0d1220').e(a + 140, floor - 5, 6, 5, '#0d1220').e(a + 135, floor - 1, 16, 1, '#0d1220')
    p.e(a + 70, floor - 41, 58, 36, '#0d1220').e(a + 71, floor - 40, 56, 34, '#101a33').e(a + 131, floor - 47, 25, 43, '#0d1220').e(a + 132, floor - 46, 23, 41, '#101a33')
    // teapot and bowl
    p.sprite(a + 24, floor - 11, ['......bb......', '.....bwwb.....', '....bbbbbb....', '...bwwwwwwb.b.', 'b.bwwbwwbwwbwb', 'wbbwbwbbwbwwb.', '.wbwwbwwbwwb..', '..bwwwwwwwwb..', '..bbwwwwwwbb..', '...bbbbbbbb...', '....bwwwwb....'], { b: '#1d4fa3', w: '#f4f7fb' }, 'bw')
    p.sprite(a + 46, floor - 4, ['bwwwwwwb', 'bwbwwbwb', '.bwwwwb.', '..bbbb..'], { b: '#1d4fa3', w: '#f4f7fb' }, 'bw')
    // the lamp
    p.e(a + 180, floor - 2, 14, 2, '#c4512f').e(a + 186, floor - 26, 2, 25, '#c4512f').e(a + 176, floor - 34, 18, 3, '#c4512f').e(a + 178, floor - 37, 14, 3, '#c4512f').e(a + 180, floor - 39, 10, 2, '#d9663f').e(a + 177, floor - 31, 16, 1, '#fff3cf')
    for (let i = 0; i < 29; i++) p.e(a + 177 - i * 0.55, floor - 30 + i, 16 + i * 1.1, 1, '#ffd98a', 0.16 * (1 - i / 38))
    still = p.canvas
  }

  const dot = (x, y, dw, dh, hex, alpha = 1) => {
    ctx.globalAlpha = alpha
    ctx.fillStyle = hex
    ctx.fillRect(Math.round((a + x) * k), Math.round((floor + y) * k), Math.ceil(dw * k), Math.ceil(dh * k))
    ctx.globalAlpha = 1
  }

  const draw = () => {
    if (!still) return
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(still, 0, 0, w * k, h * k)
    if (snow) for (const f of flakes) {
      const x = pane.x - a + ((f.x * PANE.w + Math.sin(time * 0.8 + f.y * 9) * 3 + PANE.w) % PANE.w)
      const y = pane.y - floor + ((f.y * PANE.h + time * f.v) % (PANE.h - 1))
      if (Math.abs(x - (pane.x - a) - 46) > 1.5 && !(y > -48 && x > 69)) dot(x, y, 1, 1, '#ffffff', 0.85)
    }
    // the log of a deploy, line by line, and the tick at the end
    const t = time % 13
    const rows = [[2, 20, OK], [2, 30, '#8fa3c8'], [6, 24, '#8fa3c8'], [6, 34, '#8fa3c8'], [2, 26, OK], [6, 38, '#8fa3c8'], [6, 18, '#ffc21a'], [2, 32, OK]]
    rows.forEach(([x, long, hex], i) => {
      const grown = clamp((t - i * 0.9) / 0.7)
      if (grown > 0 && t < 11.6) dot(73 + x, -37 + i * 4, long * grown, 1.6, hex)
    })
    if (t > 7.8 && t < 11.6) { // it is live
      const s = clamp((t - 7.8) / 0.25)
      dot(108, -36, 16 * s, 12, '#0f9d63')
      if (s === 1) [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]].forEach(([dx, dy]) => dot(112.5 + dx, -33.5 + dy, 1, 2, '#fff'))
    }
    if (Math.sin(time * 6) > 0 && t < 7.4) dot(73 + 2, -37 + Math.min(7, Math.ceil(t / 0.9)) * 4, 2, 2, '#ffffff')
    for (let i = 0; i < 9; i++) { // the second screen: how the server is
      const v = 6 + Math.abs(Math.sin(time * 0.7 + i * 0.9)) * 12
      dot(134 + i * 2.2, -26 - v + 8, 1.4, v, i === 8 ? '#ffc21a' : '#3f7bff')
    }
    for (let i = 0; i < 4; i++) { dot(135, -15 + i * 2.4, 1.5, 1.4, Math.sin(time * 2 + i * 2) > -0.7 ? OK : '#1c3a4a'); dot(138, -15 + i * 2.4, 9 + ((i * 5) % 7), 1.2, '#5d709a') }
    dot(66, -45, 66, 44, '#6fa0ff', 0.03 + 0.012 * Math.sin(time * 7))
    // steam over the bowl
    for (let i = 0; i < 5; i++) { const f = (time * 0.35 + i / 5) % 1; dot(49 + Math.sin(f * 7 + i) * 1.8, -6 - f * 15, 1, 2, '#ffffff', 0.4 * (1 - f)) }
    // me, from behind
    const nod = Math.sin(time * 1.3) > 0.93 ? 1 : 0
    const hands = Math.floor(time * 8) % 2
    dot(77, -6 + hands, 4, 3, '#e2ab82'); dot(107, -5 - hands, 4, 3, '#e2ab82')
    dot(88, -27 + nod, 15, 13, '#14100d'); dot(86, -23 + nod, 19, 8, '#14100d'); dot(90, -29 + nod, 11, 2, '#241c17'); dot(85, -19 + nod, 1, 4, '#e2ab82'); dot(105, -19 + nod, 1, 4, '#e2ab82')
    dot(91, -14 + nod, 9, 4, '#d29a72')
    dot(80, -10, 31, 40, '#eef2f7'); dot(77, -7, 37, 40, '#eef2f7'); dot(91, -10, 9, 2, '#cfd8e4'); dot(95, -8, 1, 40, '#d9e0ea')
    dot(79, 6, 33, 60, '#1c2233'); dot(77, 9, 37, 60, '#1c2233'); dot(81, 8, 29, 1, '#333d57')
    // the cat
    const tail = Math.sin(time * 1.6) * 4
    for (let i = 0; i < 9; i++) dot(174 + i * 0.9 + (tail * i * i) / 90, -3 - i * 1.1, 2.4, 2.4, '#e08a3a')
    dot(158, -13, 13, 13, '#e08a3a'); dot(156, -8, 17, 8, '#e08a3a'); dot(157, -21, 11, 9, '#e08a3a'); dot(157, -24, 3, 3, '#e08a3a'); dot(165, -24, 3, 3, '#e08a3a')
    dot(162, -21, 1, 3, '#b9662a'); dot(164, -21, 1, 2, '#b9662a'); dot(168, -11, 3, 1, '#b9662a'); dot(168, -8, 4, 1, '#b9662a'); dot(159, -6, 4, 6, '#fff3e2')
    const shut = Math.sin(time * 0.9) > 0.97
    dot(159 + look, -17, 2, shut ? 0.8 : 2, '#173a2a'); dot(164 + look, -17, 2, shut ? 0.8 : 2, '#173a2a'); dot(162, -14.5, 1.4, 1, '#ff9fae')
  }

  const wordsEnd = () => {
    const range = document.createRange()
    return Math.max(...[...root.querySelectorAll('.words > *')].flatMap((part) => { range.selectNodeContents(part); return [...range.getClientRects()] }).map((line) => line.right))
  }
  const resize = () => {
    const box = root.getBoundingClientRect()
    if (!box.width) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
    const under = window.innerWidth < 1140 // the words are above the picture (style.css)
    canvas.width = Math.round(box.width * dpr)
    canvas.height = Math.round(box.height * dpr)
    const least = under ? clamp(box.width / 178, 1.6, 3) : 3
    k = Math.max(1, Math.round((under ? least : clamp(box.height / 132, 3, 4.4)) * dpr))
    const place = () => { w = Math.ceil(canvas.width / k); a = under ? Math.round(w / 2 - 104) : w - 214 }
    place()
    // beside the words: smaller until the suzani, 8 dots from the picture's edge, leaves them 24 px
    if (!under) while (((a + 8) * k) / dpr < wordsEnd() - box.left + 24 && k - 1 >= Math.floor(least * dpr)) { k--; place() }
    h = Math.ceil(canvas.height / k)
    floor = h - 30
    paint()
    draw()
  }
  const step = (now) => {
    frame = requestAnimationFrame(step)
    time += clamp((now - last) / 1000, 0, 0.05)
    last = now
    draw()
  }
  const run = () => {
    cancelAnimationFrame(frame)
    last = performance.now()
    if (visible && !calm && !document.hidden) frame = requestAnimationFrame(step)
    else draw()
  }
  if (calm) time = 9
  root.addEventListener('pointermove', (e) => { look = e.clientX > root.getBoundingClientRect().left + ((a + 162) * k) / Math.min(window.devicePixelRatio || 1, 2.5) ? 1 : 0 })
  new ResizeObserver(resize).observe(root)
  document.fonts.ready.then(resize)
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() }).observe(root)
  document.addEventListener('visibilitychange', run)
  root.jump = (seconds) => { time = seconds; draw() }
}
