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

const brand = (d, box = 24) => `<svg viewBox="0 0 ${box} ${box}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`
export const brands = {
  Telegram: brand('M21.700 3.100 2.500 10.600c-.95.380-.93 1.030.020 1.330l4.850 1.510 1.880 5.750c.23.680.93.830 1.420.350l2.650-2.560 5.100 3.760c.75.520 1.500.230 1.700-.72L23.300 4.300c.23-1-.63-1.580-1.600-1.200ZM9.250 13.300l9.100-5.900-7.250 6.900-.3 3.350Z'),
  GitHub: brand('M12 .3C5.370.3 0 5.670 0 12.300c0 5.300 3.440 9.800 8.200 11.380.6.110.82-.26.82-.57 0-.29-.01-1.040-.02-2.040-3.340.72-4.040-1.610-4.040-1.610-.54-1.390-1.330-1.760-1.330-1.760-1.090-.74.080-.73.080-.73 1.210.080 1.840 1.240 1.840 1.240 1.070 1.830 2.810 1.300 3.500 1 .110-.78.420-1.310.76-1.610-2.670-.3-5.470-1.330-5.470-5.930 0-1.310.470-2.380 1.240-3.220-.140-.3-.54-1.520.100-3.180 0 0 1.010-.32 3.300 1.230.96-.27 1.980-.4 3-.4 1.020 0 2.040.130 3 .4 2.280-1.550 3.290-1.230 3.290-1.230.64 1.660.24 2.880.12 3.180.77.84 1.230 1.910 1.230 3.220 0 4.610-2.810 5.630-5.480 5.920.42.360.81 1.100.81 2.220v3.290c0 .310.210.69.82.570C20.560 22.090 24 17.590 24 12.300 24 5.670 18.630.3 12 .3'),
  LinkedIn: brand('M5.700 4.100a2.100 2.100 0 1 1-4.200 0 2.100 2.100 0 0 1 4.200 0ZM1.800 8.200h3.700V21.500H1.800ZM8.300 8.200h3.550V10h.05c.5-.94 1.700-1.930 3.500-1.930 3.750 0 4.450 2.470 4.450 5.680V21.500h-3.700v-6.870c0-1.640-.03-3.750-2.280-3.750-2.290 0-2.640 1.790-2.640 3.630V21.500H8.300Z'),
  X: brand('M18.900 1.150h3.680l-8.040 9.190L24 22.850h-7.400l-5.800-7.590-6.640 7.590H.47l8.600-9.830L0 1.150h7.590l5.250 6.930ZM17.610 20.640h2.040L6.490 3.240H4.300Z'),
}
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
