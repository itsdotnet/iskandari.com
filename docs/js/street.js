// Everything in the city that stands still. All of it is drawn here from blocks, no pictures are loaded.
// x is the place on the street, `b` the line the houses stand on.
import { clamp, seeded, textWidth } from './pixel.js?3b0f11e8'

export const WORLD = { from: -150, to: 680 }

/** Where the five short stories happen: the middle of the house, its roof and its left and right side. */
export const PLACES = {
  xatla: { x: 68, top: 50, left: 6, right: 130 },
  aytpos: { x: 189, top: 45, left: 144, right: 234 },
  me: { x: 291, top: 100, left: 250, right: 332 },
  deskpilot: { x: 387, top: 68, left: 350, right: 424 },
}
export const DESK = { x: 292, y: -62, w: 23, h: 12 } // my window, from the street line
export const HALL = { x: 354, y: -25, w: 66, h: 20 } // Deskpilot's hall
export const GATE = { x: 18, y: -31, w: 64, h: 31 } // Xatla's open gate

const WARM = ['#ffd98a', '#ffc766', '#ffe7ad', '#f8b95c']

/** How many windows are lit at this hour. */
const awake = (hour) => (hour < 1 ? 0.28 : hour < 5 ? 0.1 : hour < 8.5 ? 0.45 : hour < 16 ? 0.05 : hour < 23 ? 0.62 : 0.4)

const windows = (p, rnd, hour) => (x, y, w, h, glass = '#8fb4cc') => {
  const dice = rnd()
  const lit = p.light.dark > 0.3 && dice < awake(hour)
  if (lit) p.e(x, y, w, h, WARM[Math.floor(dice * 997) % WARM.length], 0.62 + 0.38 * p.light.dark)
  else p.r(x, y, w, h, glass).r(x, y, w, 1, '#b9d6e6')
}

export const mountains = (p, b) => {
  const rnd = seeded(41)
  const ridge = (height, steep) => {
    let line = [0.5, 0.9, 0.55, 1, 0.6, 0.85, 0.45, 0.95, 0.5]
    for (let spread = steep; line.length < p.w; spread *= 0.52) {
      line = line.flatMap((v, i) => (i < line.length - 1 ? [v, (v + line[i + 1]) / 2 + (rnd() - 0.5) * spread] : [v]))
    }
    return (x) => Math.round(line[Math.floor((x / p.w) * (line.length - 1))] * height)
  }
  const far = ridge(66, 0.62)
  const near = ridge(36, 0.5)
  for (let x = 0; x < p.w; x++) {
    const h = far(x)
    p.r(x, b - h, 1, h, far(x + 3) < h ? '#7d98bd' : '#91abcb')
    const snow = Math.max(0, Math.round((h - 40) * 0.5 + Math.sin(x * 1.7) * 3 + Math.sin(x * 0.6) * 3))
    if (h > 40) p.r(x, b - h, 1, snow, far(x + 3) < h ? '#c9d8ea' : '#f2f7fd')
  }
  for (let x = 0; x < p.w; x++) p.r(x, b - near(x), 1, near(x), near(x + 2) < near(x) ? '#5c7896' : '#6884a2')
}

export const farHouses = (p, b, hour) => {
  const rnd = seeded(7)
  const win = windows(p, rnd, hour)
  for (let x = -4; x < p.w; ) {
    const w = 10 + Math.floor(rnd() * 16)
    const h = 13 + Math.floor(rnd() * 24)
    p.r(x, b - h, w, h, ['#54708f', '#4c6684', '#5e7a98'][Math.floor(rnd() * 3)])
    p.r(x, b - h, w, 1, '#6f8bab')
    for (let y = b - h + 4; y < b - 4; y += 4) for (let i = x + 2; i < x + w - 2; i += 3) win(i, y, 1, 2, '#6d8aa8')
    x += w + (rnd() < 0.35 ? 3 : 0)
  }
}

/* ---------- what everybody in Tashkent knows ---------- */

const tvTower = (p, x, b) => {
  const steel = '#c7d0dc'
  const shade = '#94a1b4'
  for (let i = 0; i < 46; i++) { // three legs that meet
    const off = Math.round(((46 - i) / 46) * 13)
    p.r(x - 2 - off, b - i, 3, 1, steel).r(x + 2 + off, b - i, 2, 1, shade)
  }
  p.r(x - 2, b - 78, 5, 78, steel).r(x + 1, b - 78, 2, 78, shade)
  p.r(x - 6, b - 40, 13, 5, '#dfe6ee').r(x - 6, b - 37, 13, 1, '#3f7fb5')
  p.r(x - 8, b - 72, 17, 3, '#dfe6ee').r(x - 6, b - 75, 13, 3, '#8fb4cc').r(x - 5, b - 69, 11, 2, shade)
  p.r(x - 1, b - 108, 3, 30, steel).r(x + 1, b - 108, 1, 30, shade)
  for (let i = 0; i < 6; i++) p.r(x, b - 132 + i * 4, 1, 4, i % 2 ? '#f1f4f8' : '#d8412f')
  if (p.light.dark > 0.3) p.e(x - 6, b - 74, 13, 1, '#ffe7ad').e(x - 6, b - 37, 13, 1, '#6fd3ff')
}

const chorsu = (p, x, b) => { // the bazaar's blue dome
  for (let i = 0; i < 40; i++) {
    const half = Math.round(43 * Math.sqrt(1 - ((39 - i) / 40 - 0.02) ** 2 * 0.98))
    const y = b - 62 + i
    p.r(x - half, y, half * 2, 1, '#2f9fae')
    for (let k = -5; k <= 5; k++) p.r(x + Math.sin((k / 5.6) * 1.5) * half, y, 1, 1, '#1f7f92')
    if (i % 8 === 7) p.r(x - half, y, half * 2, 1, '#e8f2ee').r(x - half + 2, y - 1, half * 2 - 4, 1, '#56bcc4')
    p.r(x - half, y, Math.max(1, half * 0.14), 1, '#62c6ce')
  }
  p.r(x - 7, b - 66, 14, 4, '#e8f2ee').r(x - 5, b - 69, 10, 3, '#2f9fae').r(x - 1, b - 74, 2, 5, '#e0b24a')
  p.r(x - 44, b - 22, 88, 22, '#d9d0ba')
}

const hotel = (p, x, b, hour) => { // Hotel Uzbekistan: an open book of small arches
  const win = windows(p, seeded(23), hour)
  for (let i = 0; i < 74; i++) {
    const bend = Math.round(((i - 37) / 37) ** 2 * 5)
    p.r(x + i, b - 76 - bend, 1, 76 + bend, i < 37 ? '#cfd5da' : '#b9c2cb')
  }
  for (let row = 0; row < 14; row++) for (let i = 2; i < 71; i += 4) {
    const bend = Math.round(((i - 37) / 37) ** 2 * 5)
    win(x + i, b - 72 - bend + row * 5, 2, 3, '#6f8799')
  }
}

const minaret = (p, x, b) => {
  p.r(x - 3, b - 66, 7, 66, '#d8b98a').r(x + 1, b - 66, 3, 66, '#c2a274')
  for (let y = 58; y > 8; y -= 12) p.r(x - 3, b - y, 7, 3, '#2f8fa0').r(x - 3, b - y + 1, 7, 1, '#f1e4c4')
  p.r(x - 5, b - 70, 11, 4, '#e6cda3').r(x - 3, b - 76, 7, 6, '#caa877').r(x - 2, b - 80, 5, 4, '#2f9fae').r(x, b - 84, 1, 4, '#e0b24a')
}

export const landmarks = (p, b, hour) => {
  hotel(p, 196, b, hour)
  chorsu(p, 84, b)
  minaret(p, 262, b)
  tvTower(p, 458, b)
}

/* ---------- the street ---------- */

const tree = (p, x, b, month, tall) => {
  const cold = month === 11 || month < 2
  const leaves = cold ? null : month === 2 || month === 3 ? ['#f4b8cb', '#e89ab4', '#ffd9e4'] : month > 8 ? ['#d98b2b', '#b96a22', '#f0ad45'] : ['#3f9a58', '#2f7d47', '#62b872']
  if (tall) { // a poplar
    p.r(x, b - 46, 2, 46, '#7b6a58')
    for (let i = 0; i < 38; i++) {
      const half = Math.round(Math.sin(clamp((i + 3) / 40) * Math.PI) * 5)
      if (leaves) p.r(x + 1 - half, b - 50 + i, half * 2, 1, leaves[0]).r(x + 1, b - 50 + i, half, 1, leaves[1])
      else if (i % 3 === 0) p.r(x + 1 - half, b - 50 + i, half, 1, '#8c7a67').r(x + 1, b - 49 + i, half, 1, '#6b5b4b')
    }
    return
  }
  p.r(x - 1, b - 18, 3, 18, '#8c7a67').r(x + 1, b - 18, 1, 18, '#6b5b4b')
  if (leaves) {
    for (const [dx, dy, w, h, c] of [[-9, -30, 19, 10, 1], [-7, -35, 15, 8, 0], [-11, -26, 10, 7, 0], [2, -27, 10, 8, 1], [-4, -33, 6, 3, 2], [-8, -27, 4, 2, 2]]) p.r(x + dx, b + dy, w, h, leaves[c])
    return
  }
  for (let i = 0; i < 11; i++) for (const side of [-1, 1]) {
    p.r(x + side * i * 0.8, b - 17 - i, 1, 2, '#7b6a58')
    if (i > 3) p.r(x + side * (i * 0.3), b - 20 - i, 1, 2, '#7b6a58').r(x + side * (i * 0.8 + 2), b - 15 - i, 2, 1, '#8c7a67')
  }
  for (const [dx, dy, w] of [[-9, -28, 4], [5, -28, 4], [-4, -32, 3], [2, -31, 3], [-11, -23, 3], [9, -23, 3]]) p.r(x + dx, b + dy, w, 1, '#f4f8fd')
}

const lamp = (p, x, b) => {
  p.r(x, b - 32, 1, 32, '#3f4a5c').r(x - 1, b - 2, 3, 2, '#2f3848').r(x, b - 33, 7, 1, '#3f4a5c').r(x + 4, b - 32, 4, 1, '#5b687c')
  if (p.light.dark < 0.4) return
  p.e(x + 4, b - 32, 4, 1, '#fff3cf')
  for (let i = 0; i < 31; i++) p.e(x + 5 - i * 0.32, b - 31 + i, 2 + i * 0.64, 1, '#ffdf9a', 0.2 * p.light.dark * (1 - i / 44))
  p.e(x - 6, b, 23, 2, '#ffdf9a', 0.2 * p.light.dark)
}

const xatla = (p, b) => {
  const { left: l, right: r, top } = PLACES.xatla
  p.r(l, b - top + 4, r - l, top - 4, '#ccd6df')
  for (let x = l + 2; x < r; x += 4) p.r(x, b - top + 4, 1, top - 4, '#b5c2cd')
  p.r(l - 2, b - top, r - l + 4, 5, '#22324f').r(l - 2, b - top, r - l + 4, 1, '#3b5078')
  p.r(l, b - 4, r - l, 4, '#93a2b0')
  // the gate, lit inside
  const g = { ...GATE, y: b + GATE.y }
  p.r(g.x - 2, g.y - 2, g.w + 4, g.h + 2, '#22324f')
  p.e(g.x, g.y, g.w, g.h, '#f3dcae').e(g.x, g.y, g.w, 3, '#fff2cf').e(g.x, b - 3, g.w, 3, '#c9b07c')
  // sign and the small door
  const w = textWidth('XATLA')
  p.e(l + 88, b - 40, w + 8, 11, '#14213d').text(l + 92, b - 37, 'XATLA', '#ffffff').e(l + 88, b - 30, w + 8, 1, '#ffc21a')
  p.r(l + 90, b - 21, 11, 21, '#5c6f88').r(l + 92, b - 18, 7, 7, '#8fb4cc').r(l + 99, b - 10, 1, 2, '#e8edf3')
  p.r(l + 107, b - 20, 11, 9, '#e9eef3').r(l + 108, b - 19, 9, 7, p.light.dark > 0.3 ? '#4f6076' : '#8fb4cc').r(l + 112, b - 19, 1, 7, '#e9eef3')
}

const aytpos = (p, b) => {
  const { left: l, right: r, top } = PLACES.aytpos
  p.r(l, b - top + 3, r - l, top - 3, '#e9e2d2').r(l, b - 5, r - l, 5, '#a79c88')
  p.r(l - 2, b - top, r - l + 4, 4, '#17231f')
  const w = textWidth('AYTPOS')
  p.e(l + 4, b - top + 6, r - l - 8, 10, '#17231f').text(l + 45 - w / 2, b - top + 8, 'AYTPOS', '#ffc21a')
  // window with goods and the seller's counter
  const lit = p.light.dark > 0.3
  p.r(l + 5, b - 26, 54, 21, '#17231f')
  p[lit ? 'e' : 'r'](l + 6, b - 25, 52, 19, lit ? '#ffe6ac' : '#cfe3ea')
  const rnd = seeded(5)
  for (const shelf of [19, 12]) {
    p.r(l + 6, b - shelf, 26, 1, '#8a6b45')
    for (let x = l + 7; x < l + 31; x += 4) p.r(x, b - shelf - 4, 3, 4, ['#d8412f', '#2f7dc4', '#f0a22e', '#4f9a5e', '#f1f4f8', '#7a5bb5'][Math.floor(rnd() * 6)])
  }
  p.r(l + 38, b - 13, 20, 7, '#8a6b45').r(l + 38, b - 14, 20, 1, '#b98f5c').r(l + 40, b - 18, 6, 4, '#17231f')
  if (lit) p.e(l + 41, b - 17, 4, 2, '#ffc21a')
  // awning
  for (let i = 0; i < 60; i += 6) p.r(l + 2 + i, b - 29, 6, 5, i % 12 ? '#fff3cf' : '#f2b20f').r(l + 3 + i, b - 24, 4, 1, i % 12 ? '#fff3cf' : '#f2b20f')
  // door and what stands outside: cement, pipes, a ladder
  p.r(l + 64, b - 23, 13, 23, '#17231f')[lit ? 'e' : 'r'](l + 66, b - 21, 9, 15, lit ? '#ffe6ac' : '#9fc4d4')
  p.r(l + 73, b - 12, 1, 3, '#ffc21a')
  for (const [dx, dy] of [[0, 4], [8, 4], [4, 8], [1, 12]]) p.r(r - 10 + dx, b - dy, 8, 4, '#c9c1b0').r(r - 10 + dx, b - dy, 8, 1, '#e4ddcd').r(r - 7 + dx, b - dy + 2, 3, 1, '#d8412f')
}

const home = (p, b, hour) => { // a panel house with a mosaic, as they were built here
  const { left: l, right: r, top } = PLACES.me
  const win = windows(p, seeded(77), hour)
  const w = r - l
  p.r(l, b - top, w, top, '#ddd0b8').r(l - 1, b - top, w + 2, 3, '#b8a98e').r(r - 5, b - top + 3, 5, top - 3, '#cbbda4')
  // roof: tank, dish, aerials
  p.r(l + 12, b - top - 6, 12, 6, '#8d99a6').r(l + 12, b - top - 6, 12, 1, '#b5c0ca').r(l + 40, b - top - 10, 1, 10, '#5b687c').r(l + 37, b - top - 9, 7, 1, '#5b687c')
  p.r(l + 38, b - top - 6, 5, 1, '#5b687c').r(l + 58, b - top - 5, 5, 4, '#e8edf3').r(l + 60, b - top - 2, 1, 2, '#5b687c')
  // the mosaic: a girih of stars
  const m = ['..a.b.a..', '.a.bbb.a.', 'a.bcccb.a', '.bccdccb.', 'bbcdddcbb', '.bccdccb.', 'a.bcccb.a', '.a.bbb.a.', '..a.b.a..']
  p.r(l + 5, b - top + 7, 13, 82, '#1f6f86')
  for (let y = 0; y < 9; y++) p.sprite(l + 7, b - top + 8 + y * 9, m, { a: '#56bcc4', b: '#f3e4c0', c: '#e0a23a', d: '#c4512f' })
  p.r(l + 5, b - 14, 13, 1, '#f3e4c0')
  for (let floor = 0; floor < 6; floor++) {
    const y = b - 15 - floor * 15
    if (floor) p.r(l + 20, y + 13, w - 25, 1, '#c6b79d')
    if (y < b - top + 8) break
    for (const [i, x] of [22, 34, 52, 66].entries()) {
      if (floor === 3 && i > 0) continue // my flat has its own windows
      if (floor === 0 && i === 1) continue // the entrance
      const balcony = i === 2 && floor > 0
      p.r(l + x - 1, y - 1, balcony ? 12 : 10, 11, '#f1ead9')
      win(l + x, y, balcony ? 10 : 8, 9)
      p.r(l + x + (balcony ? 5 : 4), y, 1, 9, '#f1ead9')
      if (balcony) p.r(l + x - 2, y + 6, 14, 6, floor % 2 ? '#b9cdd3' : '#c9a98a').r(l + x - 2, y + 6, 14, 1, '#f1ead9')
    }
  }
  p.r(l + 33, b - 17, 13, 17, '#8a7a63').r(l + 35, b - 14, 9, 14, '#4a4238').r(l + 31, b - 19, 17, 2, '#b8a98e')
  if (p.light.dark > 0.3) p.e(l + 38, b - 17, 3, 1, '#fff3cf')
}

const deskpilot = (p, b) => {
  const { left: l, right: r, top } = PLACES.deskpilot
  p.r(l, b - top, r - l, top, '#46566f').r(l - 1, b - top, r - l + 2, 2, '#64789a').r(r - 3, b - top + 2, 3, top - 2, '#3a485e')
  // two floors of servers behind glass
  for (const y of [b - 61, b - 47]) {
    p.r(l + 4, y, r - l - 9, 11, '#0e1728')
    for (let x = l + 6; x < r - 9; x += 8) p.r(x, y + 1, 6, 10, '#24324c').r(x, y + 1, 6, 1, '#3b4d70')
  }
  const w = textWidth('DESKPILOT')
  p.e(l + 4, b - 35, r - l - 9, 8, '#0e1728').text(l + 36 - w / 2, b - 33, 'DESKPILOT', '#7ee0b8')
  const h = { ...HALL, y: b + HALL.y }
  p.e(h.x, h.y, h.w, h.h, '#d9e9f2').e(h.x, h.y, h.w, 2, '#ffffff').e(h.x, h.y + h.h - 3, h.w, 3, '#9db3c4')
  p.r(l, b - 5, r - l, 5, '#334059')
}

const metro = (p, x, b) => {
  p.r(x, b - 19, 48, 3, '#dfe4ea').r(x - 2, b - 21, 52, 2, '#f4f6f9').r(x + 3, b - 16, 2, 16, '#aab4c0').r(x + 42, b - 16, 2, 16, '#aab4c0')
  p.r(x + 8, b - 14, 32, 14, '#26344c')
  if (p.light.dark > 0.3) p.e(x + 8, b - 14, 32, 14, '#ffdf9a', 0.55)
  for (let i = 0; i < 6; i++) p.r(x + 10 + i * 4, b - 12 + i * 2, 30 - i * 4, 2, i % 2 ? '#6d7b90' : '#8b99ad')
  p.r(x + 53, b - 34, 1, 34, '#3f4a5c').e(x + 48, b - 43, 11, 10, '#1767c4').text(x + 51, b - 41, 'M', '#ffffff')
}

const old = (p, x, w, h, b, wall, rnd, hour) => { // the low houses of the old town, with a carved gate
  const win = windows(p, rnd, hour)
  p.r(x, b - h, w, h, wall).r(x - 1, b - h - 2, w + 2, 2, '#8a6b45').r(x, b - 3, w, 3, '#a58c68')
  for (let i = 5; i < w - 20; i += 13) { p.r(x + i - 1, b - h + 6, 9, 10, '#7d5c39'); win(x + i, b - h + 7, 7, 8) }
  p.r(x + w - 15, b - 18, 11, 18, '#6b4a2c').r(x + w - 14, b - 17, 4, 17, '#8f673f').r(x + w - 9, b - 17, 4, 17, '#8f673f').r(x + w - 13, b - 13, 2, 6, '#6b4a2c').r(x + w - 8, b - 13, 2, 6, '#6b4a2c')
}

const block = (p, x, w, h, b, wall, rnd, hour) => {
  const win = windows(p, rnd, hour)
  p.r(x, b - h, w, h, wall).r(x - 1, b - h, w + 2, 2, '#8d99a6')
  for (let y = b - h + 6; y < b - 8; y += 12) for (let i = 5; i < w - 8; i += 12) win(x + i, y, 7, 7)
}

export const street = (p, b, hour, month) => {
  const rnd = seeded(99)
  old(p, -150, 62, 26, b, '#d9c49c', rnd, hour)
  old(p, -84, 48, 22, b, '#cfb78c', rnd, hour)
  old(p, -34, 34, 27, b, '#dcc9a6', rnd, hour)
  block(p, 546, 50, 62, b, '#c9bfae', rnd, hour)
  block(p, 602, 78, 50, b, '#b9c2cb', rnd, hour)
  tree(p, 240, b, month, true)
  tree(p, 341, b, month, true)
  tree(p, 434, b, month, true)
  xatla(p, b)
  aytpos(p, b)
  home(p, b, hour)
  deskpilot(p, b)
  metro(p, 452, b)
  for (const x of [-92, -2, 137, 530, 598]) tree(p, x, b, month, false)
  // the ground
  const snow = month === 11 || month < 2
  p.r(WORLD.from, b, WORLD.to - WORLD.from, 5, '#b4bac4').r(WORLD.from, b + 5, WORLD.to - WORLD.from, 1, '#808a9a')
  p.r(WORLD.from, b + 6, WORLD.to - WORLD.from, 60, '#4c5667')
  for (let x = WORLD.from; x < WORLD.to; x += 9) p.r(x, b, 1, 5, '#a3aab6')
  for (let x = WORLD.from; x < WORLD.to; x += 18) p.r(x, b + 17, 9, 1, '#d9d6c8')
  p.r(WORLD.from, b + 29, WORLD.to - WORLD.from, 1, '#808a9a').r(WORLD.from, b + 30, WORLD.to - WORLD.from, 60, '#9aa3b1')
  for (let i = 0; i < 6; i++) p.r(236 + i * 3, b + 7, 2, 21, '#d9d6c8')
  if (snow) for (let x = WORLD.from; x < WORLD.to; x += 3) {
    const n = Math.round(1.2 + Math.sin(x * 0.21) + Math.sin(x * 0.07) * 1.2)
    if (n > 0) p.r(x, b + 5 - n, 3, n, '#eef4fb')
    if (n > 1) p.r(x, b + 29 - n + 1, 3, n, '#dfe8f2')
  }
  for (const x of [-60, 134, 242, 338, 442, 560]) lamp(p, x, b)
}
