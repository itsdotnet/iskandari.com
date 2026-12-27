// Icons: thin ones for buttons, pixel ones for the kinds of work.
const line = (body, cls = '') => `<svg${cls && ` class="${cls}"`} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`

export const sun = line('<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1"/>', 'sun')
export const moon = line('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>', 'moon')
export const globe = line('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.400 5.600 12 3Z"/>')
export const chevron = line('<path d="m6 9 6 6 6-6"/>', 'down')
export const arrow = line('<path d="M5 12h14M13 6l6 6-6 6"/>', 'arrow')
export const check = line('<path d="m5 12.500 4.500 4.500L19 7.500"/>')
export const pauseIcon = '<svg class="stop" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3.500" height="12" rx="1"/><rect x="9.500" y="2" width="3.500" height="12" rx="1"/></svg>'
export const playIcon = '<svg class="play" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.500v11a.8.8 0 0 0 1.200.700l9-5.500a.8.8 0 0 0 0-1.400l-9-5.500A.8.8 0 0 0 4 2.500Z"/></svg>'

const rects = (list) => list.map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`).join('')
const pixels = (rows, colours) => rects(rows.flatMap((row, y) => {
  const list = []
  for (let x = 0; x < row.length; ) {
    let end = x + 1
    while (row[end] === row[x]) end++
    if (colours[row[x]]) list.push([x, y, end - x, 1, colours[row[x]]])
    x = end
  }
  return list
}))

// the sign of the site: a window at night with the light on
const sign = `${rects([[4, 3, 7, 8, '#ffc85c'], [12, 3, 7, 8, '#2c3f86'], [4, 12, 7, 8, '#2c3f86'], [12, 12, 7, 8, '#3ddc97'], [4, 3, 7, 1, '#ffe7ad'], [12, 3, 7, 1, '#4a62b8'], [4, 12, 7, 1, '#4a62b8'], [12, 12, 7, 1, '#a4f5d0']])}`
const frame = `<rect x="0" y="0" width="23" height="23" rx="7" fill="#0c1230"/>`
export const logo = `<svg viewBox="0 0 23 23" shape-rendering="geometricPrecision" aria-hidden="true">${frame}${sign}</svg>`
export const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 23">${frame}${sign}</svg>`

const tile = (body) => `<svg class="icon" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="#101a3c" d="M3 0h18v1h1v1h1v1h1v18h-1v1h-1v1h-1v1H3v-1H2v-1H1v-1H0V3h1V2h1V1h1z"/><path fill="#16235c" d="M0 15h24v6h-1v1h-1v1h-1v1H3v-1H2v-1H1v-1H0z"/>${body}</svg>`

export const icons = {
  cylinder: tile(rects([
    [7, 4, 10, 1, '#ffe7ad'], [5, 5, 14, 2, '#ffd978'], [7, 7, 10, 1, '#ffc21a'], [5, 7, 2, 4, '#ffc21a'], [17, 7, 2, 4, '#c98a12'], [7, 8, 10, 3, '#f2b20f'], [7, 11, 10, 1, '#c98a12'],
    [5, 12, 14, 3, '#f2b20f'], [5, 12, 2, 3, '#ffc21a'], [17, 12, 2, 3, '#c98a12'], [7, 15, 10, 1, '#c98a12'], [5, 16, 14, 2, '#f2b20f'], [5, 16, 2, 2, '#ffc21a'], [17, 16, 2, 2, '#c98a12'], [6, 18, 12, 1, '#e0a311'], [8, 19, 8, 1, '#c98a12'],
    [15, 9, 1, 1, '#3ddc97'], [15, 13, 1, 1, '#3ddc97'], [15, 17, 1, 1, '#c4512f'],
  ])),
  plane: tile(pixels([
    '', '', '', '', '...................ww', '................wwww', '.............wwwwwww', '..........wwwwwwbww', '.......wwwwwwwbbwww', '....wwwwwwwwbbwwwww', '...wwwwwwwbbwwwwww', '......wwbbbwwwwwww', '.......bbbwwwwwww', '.......bbwwwwwwww', '.......bbbwwwwww', '.......bb.bwwwww', '.......b...bwwww', '............bwww', '.............ww',
  ].map((r) => r.padEnd(24, '.')), { w: '#dff1ff', b: '#5ab4f0' })),
  server: tile(rects([4, 10, 16].flatMap((y, i) => [
    [4, y, 16, 5, '#c7d0dc'], [4, y, 16, 1, '#eef3f8'], [4, y + 4, 16, 1, '#8593a8'], [6, y + 2, 2, 1, '#3ddc97'], [9, y + 2, 2, 1, i === 1 ? '#ffc21a' : '#3ddc97'], [14, y + 2, 4, 1, '#5b687c'],
  ]))),
  window: tile(rects([
    [3, 5, 18, 14, '#eef3f8'], [3, 5, 18, 3, '#c4512f'], [4, 6, 1, 1, '#ffd978'], [6, 6, 1, 1, '#eef3f8'], [8, 6, 1, 1, '#3ddc97'], [5, 10, 6, 1, '#2b3447'], [5, 12, 5, 1, '#93a2b0'], [5, 14, 6, 1, '#93a2b0'], [5, 16, 4, 1, '#3f7bff'], [13, 10, 6, 7, '#8fc4e8'], [13, 14, 6, 3, '#3f9a58'], [16, 11, 2, 2, '#ffd978'], [3, 18, 18, 1, '#c7d0dc'],
  ])),
}
