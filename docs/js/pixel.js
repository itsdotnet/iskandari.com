// Small tools for the pixel pictures: a low-resolution canvas that is painted once and later shown enlarged,
// the light of the hour, a seeded random and a tiny typeface for shop signs.

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const css = (c, alpha = 1) => `rgba(${c.map((v) => Math.round(Math.min(255, Math.max(0, v)))).join()},${alpha})`
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
export const mixHex = (a, b, t) => css(mix(rgb(a), rgb(b), t))

/** The same numbers on every visit, so the city never changes its houses. */
export const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/* ---------- the light ---------- */

const RAD = Math.PI / 180
const PLACE = { lat: 41.3, lon: 69.25, zone: 5 }

/** Hours of sunrise and sunset in Tashkent on this day (good to a couple of minutes). */
export const sunHours = (date) => {
  const day = Math.floor((date - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5)
  const b = (360 / 365) * (day - 81) * RAD
  const equation = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)
  const tilt = 23.45 * Math.sin(b) * RAD
  const cos = (Math.sin(-0.83 * RAD) - Math.sin(PLACE.lat * RAD) * Math.sin(tilt)) / (Math.cos(PLACE.lat * RAD) * Math.cos(tilt))
  const half = Math.acos(cos) / RAD / 15
  const noon = 12 + PLACE.zone - PLACE.lon / 15 - equation / 60
  return { rise: noon - half, set: noon + half }
}

export const tashkentNow = () => new Date(Date.now() + PLACE.zone * 36e5)

// sky from top to horizon, the colour everything is lit with, how dark it is
const SKIES = {
  night: { sky: ['#060a1c', '#0b1436', '#1a2a63'], lit: [0.3, 0.36, 0.62], dark: 1 },
  dawn: { sky: ['#1a2f68', '#5b5593', '#f0a07c'], lit: [0.82, 0.66, 0.74], dark: 0.45 },
  day: { sky: ['#17519a', '#2668b0', '#9fcdea'], lit: [1, 1, 1], dark: 0 },
  dusk: { sky: ['#1b2c66', '#7a4d85', '#f79a5c'], lit: [0.86, 0.6, 0.62], dark: 0.5 },
  blue: { sky: ['#0b1335', '#232c69', '#6b4c84'], lit: [0.46, 0.44, 0.72], dark: 0.85 },
}

export const lightAt = (hour, { rise, set }) => {
  const keys = [
    [0, 'night'], [rise - 1.4, 'night'], [rise - 0.1, 'dawn'], [rise + 1.3, 'day'],
    [set - 1.4, 'day'], [set, 'dusk'], [set + 0.6, 'blue'], [set + 1.6, 'night'], [24, 'night'],
  ]
  let i = 0
  while (i < keys.length - 2 && hour >= keys[i + 1][0]) i++
  const [from, to] = [keys[i], keys[i + 1]]
  const t = clamp((hour - from[0]) / Math.max(0.01, to[0] - from[0]))
  const [a, b] = [SKIES[from[1]], SKIES[to[1]]]
  return {
    sky: a.sky.map((c, n) => mix(rgb(c), rgb(b.sky[n]), t)),
    lit: mix(a.lit, b.lit, t),
    dark: a.dark + (b.dark - a.dark) * t,
  }
}

/* ---------- the canvas ---------- */

export class Paint {
  constructor(width, height, light) {
    this.canvas = document.createElement('canvas')
    this.canvas.width = Math.max(1, Math.ceil(width))
    this.canvas.height = Math.max(1, Math.ceil(height))
    this.ctx = this.canvas.getContext('2d')
    this.light = light
    this.w = this.canvas.width
    this.h = this.canvas.height
    this.cache = new Map()
  }

  tint(hex) {
    let c = this.cache.get(hex)
    if (!c) {
      c = css(rgb(hex).map((v, i) => v * (this.light?.lit[i] ?? 1)))
      this.cache.set(hex, c)
    }
    return c
  }

  /** A block in the light of the hour. */
  r(x, y, w, h, hex) {
    this.ctx.fillStyle = this.tint(hex)
    this.ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
    return this
  }

  /** A block that shines by itself: lamps, screens, signs. */
  e(x, y, w, h, hex, alpha = 1) {
    this.ctx.globalAlpha = alpha
    this.ctx.fillStyle = hex
    this.ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
    this.ctx.globalAlpha = 1
    return this
  }

  /** A little picture from rows of letters; `own` letters shine by themselves. */
  sprite(x, y, rows, colours, own = '') {
    rows.forEach((row, dy) => {
      for (let dx = 0; dx < row.length; dx++) {
        const c = colours[row[dx]]
        if (c) this[own.includes(row[dx]) ? 'e' : 'r'](x + dx, y + dy, 1, 1, c)
      }
    })
    return this
  }

  text(x, y, words, hex, own = true) {
    let at = x
    for (const letter of words) {
      const rows = FONT[letter]
      if (rows) rows.forEach((row, dy) => [...row].forEach((p, dx) => p === '#' && this[own ? 'e' : 'r'](at + dx, y + dy, 1, 1, hex)))
      at += (rows?.[0].length ?? 2) + 1
    }
    return this
  }

  /** The sky: three colours from top to horizon, joined with a 4×4 pattern as in old games. */
  sky(stops, horizon) {
    const image = this.ctx.createImageData(this.w, this.h)
    const steps = 22
    for (let y = 0; y < this.h; y++) {
      const v = clamp(y / horizon) * steps
      const low = Math.floor(v)
      const part = v - low
      const at = (n) => {
        const t = clamp(n / steps)
        return t < 0.55 ? mix(stops[0], stops[1], t / 0.55) : mix(stops[1], stops[2], (t - 0.55) / 0.45)
      }
      const pair = [at(low), at(low + 1)]
      for (let x = 0; x < this.w; x++) {
        const c = pair[part > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0]
        const i = (y * this.w + x) * 4
        image.data[i] = c[0]
        image.data[i + 1] = c[1]
        image.data[i + 2] = c[2]
        image.data[i + 3] = 255
      }
    }
    this.ctx.putImageData(image, 0, 0)
    return this
  }
}

export const textWidth = (words) => [...words].reduce((sum, l) => sum + (FONT[l]?.[0].length ?? 2) + 1, -1)

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)

const FONT = Object.fromEntries(Object.entries({
  A: '.##. #..# #### #..# #..#', C: '.### #... #... #... .###', D: '###. #..# #..# #..# ###.', E: '#### #... ###. #... ####',
  I: '# # # # #', K: '#..# #.#. ##.. #.#. #..#', L: '#... #... #... #... ####', M: '#...# ##.## #.#.# #...# #...#', N: '#..# ##.# #.## #..# #..#',
  O: '.##. #..# #..# #..# .##.', P: '###. #..# ###. #... #...', R: '###. #..# ###. #.#. #..#', S: '.### #... .##. ...# ###.',
  T: '### .#. .#. .#. .#.', V: '#...# #...# #...# .#.#. ..#..', X: '#..# #..# .##. #..# #..#', Y: '#.# #.# .#. .#. .#.', 1: '.# ## .# .# .#',
}).map(([k, v]) => [k, v.split(' ')]))
