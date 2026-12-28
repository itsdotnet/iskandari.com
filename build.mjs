// Makes the finished site: content.mjs + src/ → docs/, which GitHub Pages serves at iskandari.com.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { LANGS, LANG_NAMES, LINKS, NAME, OTHER_SPELLINGS, SITE, cv, home, skillPage, skills, stages, story, ui, work } from './content.mjs'
import { arrow, brands, check, chevron, favicon, globe, icons, logo, moon, pauseIcon, playIcon, sun } from './icons.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, 'docs')
const today = new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 10)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const words = (value, lang) => (typeof value === 'string' ? value : value[lang])
const outside = (lang) => `target="_blank" rel="noopener"><span class="sr">${esc(ui.newTab[lang])}: </span`

/* ---------- pages and their addresses ---------- */

const root = (lang) => (lang === 'en' ? '' : `${lang}/`)
const pages = [
  { key: 'home', path: root, title: home.title, description: home.description },
  { key: 'cv', path: (lang) => `${root(lang)}cv/`, title: cv.title, description: cv.description },
  ...skills.map((s) => ({ key: s.key, path: (lang) => `${root(lang)}${s.slug[lang]}/`, title: s.title, description: s.description, skill: s })),
]
const pageOf = (key) => pages.find((p) => p.key === key)

/** From one page to another, so the site works at any address. */
const relative = (from) => {
  const up = '../'.repeat(from.split('/').length - 1)
  return (to) => `${up}${to}` || './'
}

/* ---------- for Google ---------- */

const person = (lang) => ({
  '@type': 'Person',
  '@id': `${SITE}/#me`,
  name: NAME[lang],
  givenName: NAME[lang].split(' ')[0],
  familyName: NAME[lang].split(' ')[1],
  alternateName: [...new Set([...OTHER_SPELLINGS, 'itsdotnet'])].filter((n) => n !== NAME[lang]),
  jobTitle: { en: 'Software developer', uz: 'Dasturchi', ru: 'Программист' }[lang],
  description: home.description[lang],
  url: `${SITE}/${root(lang)}`,
  image: `${SITE}/img/iskandar-qodirov.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: { en: 'Tashkent', uz: 'Toshkent', ru: 'Ташкент' }[lang], addressCountry: 'UZ' },
  worksFor: [{ '@type': 'Organization', name: 'Tamal Soft', url: LINKS.company }, { '@type': 'Organization', name: 'Pharma Cosmos' }],
  knowsAbout: ['1C:Enterprise', '.NET', 'C#', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'Python', 'Telegram bots', 'Telegram Mini Apps', 'Linux', 'Docker'],
  alumniOf: { '@type': 'EducationalOrganization', name: 'Najot Ta’lim', url: 'https://najottalim.uz/' },
  knowsLanguage: ['uz', 'en', 'ru'],
  sameAs: [LINKS.github, LINKS.linkedin, LINKS.x],
})

const jsonld = (page, lang) => {
  const url = `${SITE}/${page.path(lang)}`
  const base = { '@id': url, url, name: page.title[lang], description: page.description[lang], inLanguage: lang, dateModified: `${today}T00:00:00+05:00` }
  const graph = page.key === 'home'
    ? [{ '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Iskandar Qodirov', alternateName: 'iskandari.com' }, { '@type': 'ProfilePage', ...base, mainEntity: person(lang) }]
    : [
        { '@type': page.key === 'cv' ? 'ProfilePage' : 'WebPage', ...base, [page.key === 'cv' ? 'mainEntity' : 'about']: person(lang) },
        { '@type': 'BreadcrumbList', itemListElement: [[NAME[lang], root(lang)], [page.skill ? page.skill.h1[lang] : ui.cv[lang], page.path(lang)]].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}/${path}` })) },
      ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

const reach = [['Telegram', LINKS.write], ['GitHub', LINKS.github], ['LinkedIn', LINKS.linkedin], ['X', LINKS.x]]

/* ---------- the frame of every page ---------- */

const layout = (page, lang, stamp, body) => {
  const to = relative(page.path(lang))
  const url = (l) => `${SITE}/${page.path(l)}`
  const homeUrl = to(root(lang))
  const here = (yes) => (yes ? ' aria-current="page"' : '')
  const nav = [
    [ui.work[lang], `${page.key === 'home' ? '' : homeUrl}#work`],
    [ui.skills[lang], `${page.key === 'home' ? '' : homeUrl}#skills`, Boolean(page.skill)],
    [ui.about[lang], `${page.key === 'home' ? '' : homeUrl}#about`],
    [ui.cv[lang], to(pageOf('cv').path(lang)), page.key === 'cv'],
  ]
  // somebody whose phone speaks Uzbek or Russian gets the first page in it; who chose a language keeps it
  const greet = page.key === 'home' && lang === 'en'
    ? `<script>(function(){var l;try{l=localStorage.getItem('lang')}catch(e){}if(!l&&document.referrer.indexOf(location.origin)!==0)l=(navigator.language||'').slice(0,2);if((l==='uz'||l==='ru')&&!location.hash)location.replace(l+'/')})()</script>`
    : ''
  return `<!doctype html>
<html lang="${lang}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${greet}<title>${esc(page.title[lang])}</title>
<meta name="description" content="${esc(page.description[lang])}">
<link rel="canonical" href="${url(lang)}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta name="theme-color" content="#f2f3f1">
<script>(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;if(t==='dark')document.querySelector('meta[name=theme-color]').content='#0b0d0c'})()</script>
<meta property="og:type" content="${page.skill ? 'website' : 'profile'}">
<meta property="og:site_name" content="${esc(NAME[lang])}">
<meta property="og:title" content="${esc(page.title[lang])}">
<meta property="og:description" content="${esc(page.description[lang])}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:locale" content="${{ en: 'en_US', uz: 'uz_UZ', ru: 'ru_RU' }[lang]}">
<meta property="og:image" content="${SITE}/img/${page.key === 'cv' ? 'card' : 'og'}-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@its_dotnet">
<link rel="icon" href="${to('favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${to('favicon-48.png')}" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${to('apple-touch-icon.png')}">
${['inter', 'inter-tight'].map((family) => `<link rel="preload" href="${to(`fonts/${family}-${lang === 'ru' ? 'cyrillic' : 'latin'}.woff2`)}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${to('style.css')}?${stamp}">
<script type="module" src="${to('js/site.js')}?${stamp}"></script>
<script defer src="${to('hisob.js')}" data-site="iskandari.com"></script>
<script type="application/ld+json">${jsonld(page, lang)}</script>
</head>
<body>
<a class="skip" href="#main">${ui.skip[lang]}</a>
<header class="top"><div class="wrap">
<a class="logo" href="${homeUrl}" aria-label="${esc(NAME[lang])}">${logo}<span>iskandari</span></a>
<nav aria-label="${ui.menu[lang]}">${nav.map(([name, href, on]) => `<a href="${href}"${here(on)}>${name}</a>`).join('')}</nav>
<div class="tools">
<button class="round" type="button" data-theme-switch aria-label="${ui.theme[lang]}">${sun}${moon}</button>
<details class="lang"><summary aria-label="${ui.language[lang]}: ${LANG_NAMES[lang]}">${globe}<span aria-hidden="true">${lang.toUpperCase()}</span>${chevron}</summary><ul>${LANGS.map((l) => `<li><a href="${to(page.path(l))}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${LANG_NAMES[l]}</a></li>`).join('')}</ul></details>
<a class="button main" href="${LINKS.write}" data-stat="telegram" ${outside(lang)}>${ui.write[lang]}</a>
</div>
</div></header>
<main id="main">
${body(to)}
</main>
<footer class="foot wrap">
<div><p>${esc(NAME[lang])}. ${ui.alsoWritten[lang]}: ${OTHER_SPELLINGS.filter((n) => n !== NAME[lang]).join(', ')}.</p>
<p>${ui.counted[lang]}</p></div>
<ul class="icons">${reach.map(([name, href]) => `<li><a class="round" href="${href}" title="${name}"${name === 'Telegram' ? ' data-stat="telegram"' : ''} target="_blank" rel="noopener"><span class="sr">${name}, ${ui.newTab[lang]}</span>${brands[name]}</a></li>`).join('')}</ul>
</footer>
<nav class="dock"${page.key === 'home' ? ' data-away' : ''} aria-label="${ui.menu[lang]}"><a href="${nav[0][1]}">${nav[0][0]}</a><a href="${nav[2][1]}">${nav[2][0]}</a><a href="${nav[3][1]}"${here(nav[3][2])}>${nav[3][0]}</a><a class="main" href="${LINKS.write}" data-stat="telegram" ${outside(lang)}>${ui.writeShort[lang]}</a></nav>
</body>
</html>
`
}

/* ---------- parts ---------- */

const button = (href, text, kind = '', extra = '') => `<a class="button ${kind}" href="${href}" ${extra}>${text}</a>`
const outButton = (href, text, kind, lang, stat = '') => `<a class="button ${kind}" href="${href}"${stat && ` data-stat="${stat}"`} ${outside(lang)}>${text}</a>`

const shotLang = (project, lang) => (project.languages === 'one' ? '' : project.languages === 'uz-ru' ? (lang === 'ru' ? '-ru' : '-uz') : `-${lang}`)
const picture = (project, lang, to, sizes) => {
  const tail = shotLang(project, lang)
  const img = (name, cls, alt) => `<img class="${cls}" src="${to(`img/${name}${tail}.webp`)}" width="${sizes[name + tail][0]}" height="${sizes[name + tail][1]}" alt="${esc(alt[lang])}" loading="lazy" decoding="async">`
  return `<div class="stage">${project.shot ? img(project.shot, 'screen', project.alt) : ''}${project.phone ? img(project.phone, 'phone', project.phoneAlt) : ''}</div>`
}
const projectLinks = (project, lang) => project.links.map((l, i) => outButton(words(l.url, lang), ui[l.key][lang], i ? '' : 'soft', lang, l.key === 'tryDemo' ? 'demo' : '').replace('class="button "', 'class="button soft"')).join('')

const contact = (lang) => `<section class="wrap" id="contact"><div class="desk" data-desk><canvas aria-hidden="true"></canvas><div class="words">
<h2>${home.contactTitle[lang]}</h2>
<p>${home.contactText[lang]}</p>
${outButton(LINKS.write, ui.write[lang], '', lang, 'telegram')}
</div></div></section>`

const skillCards = (list, lang, to) => `<div class="can">${list.map((s) => `<a href="${to(pageOf(s.key).path(lang))}">${icons[s.icon]}<span><h3>${s.short[lang]}</h3><p>${s.card[lang]}</p></span>${arrow}</a>`).join('')}</div>`.replace(/<span><h3>/g, '<div><h3>').replace(/<\/p><\/span>/g, '</p></div>')

/* ---------- the pages ---------- */

const homePage = (lang, sizes) => (to) => {
  const place = { aytpos: '#aytpos', xatla: '#xatla', karvon: '#karvon', deskpilot: '#deskpilot', me: '#about' }
  const label = { aytpos: 'Aytpos', xatla: 'Xatla', karvon: 'Karvon', deskpilot: 'Deskpilot', me: NAME[lang].split(' ')[0] }
  return `<div class="wrap"><div class="city" data-city>
<canvas aria-hidden="true"></canvas>
${['xatla', 'aytpos', 'me', 'deskpilot'].map((k) => `<a data-place="${k}" href="${place[k]}"><span class="sr">${label[k]}: ${stages[k][lang]}</span></a>`).join('\n')}
<div class="city-text">
<p class="role">${ui.role[lang]}</p>
<h1>${esc(NAME[lang])}</h1>
<p class="lead">${home.lead[lang]}</p>
<div class="go">${outButton(LINKS.write, ui.write[lang], '', lang, 'telegram')}${button('#work', ui.seeWork[lang], 'ghost')}</div>
</div>
<div class="bar" data-bar>
<div class="told">${Object.entries(stages).map(([k, text]) => `<a data-stage="${k}" href="${place[k]}" tabindex="-1"><b>${label[k]}</b><span>${text[lang]}</span></a>`).join('')}</div>
<div class="time"><output class="mono" data-clock></output><input type="range" min="0" max="1439" step="5" value="720" data-hour aria-label="${ui.hour[lang]}"><button type="button" class="mono" data-now>${ui.now[lang]}</button><button type="button" data-pause data-stop="${ui.pause[lang]}" data-go="${ui.play[lang]}">${pauseIcon}${playIcon}</button></div>
</div>
</div></div>

<section class="wrap" id="work">
<div class="head"><h2>${home.workTitle[lang]}</h2><p class="quiet prose">${home.workText[lang].replace('Tamal Soft', `<a href="${LINKS.company}${lang === 'uz' ? '' : `${lang}/`}" target="_blank" rel="noopener">Tamal Soft</a>`)}</p></div>
<div class="works">${work.map((p) => `<article class="card ${p.shape}" id="${p.key}">${picture(p, lang, to, sizes)}<div class="body"><p class="kind">${p.kind[lang]}</p><h3>${p.name}</h3><p class="words">${p.text[lang]}</p><p class="stack mono">${p.stack.join(' · ')}</p>${p.links.length ? `<div class="links">${projectLinks(p, lang)}</div>` : ''}</div></article>`).join('\n')}</div>
</section>

<section class="wrap" id="skills">
<div class="head"><h2>${home.skillsTitle[lang]}</h2></div>
${skillCards(skills, lang, to)}
</section>

<section class="wrap" id="about"><div class="me">
<div class="photo"><picture><source srcset="${to('img/iskandar-qodirov.webp')}?${stamp}" type="image/webp"><img src="${to('img/iskandar-qodirov.jpg')}?${stamp}" width="1000" height="1000" alt="${esc(NAME[lang])}" loading="lazy"></picture></div>
<div class="past"><h2>${home.aboutTitle[lang]}</h2><p>${home.aboutText[lang]}</p>
<ol class="years">${story.map((s) => `<li><span class="mono">${s.year}</span><p>${s.text[lang]}</p></li>`).join('')}</ol>
${button(to(pageOf('cv').path(lang)), ui.cv[lang], 'main')}</div>
</div></section>

${contact(lang)}`
}

const skillBody = (skill, lang, sizes) => (to) => {
  const project = work.find((p) => p.key === skill.project)
  return `<div class="text lead-page"><div><h1>${skill.h1[lang]}</h1><p class="lead">${skill.lead[lang]}</p><div class="go">${outButton(LINKS.write, ui.write[lang], 'main', lang, 'telegram')}${button(`${to(root(lang))}#work`, ui.seeWork[lang])}</div></div>${icons[skill.icon]}</div>
<div class="text"><div class="sheet"><h2>${skillPage.does[lang]}</h2><ul class="does">${skill.does.map((d) => `<li>${check}<span>${d[lang]}</span></li>`).join('')}</ul></div>
<div class="example"><div class="prose"><h2>${skillPage.story[lang]}</h2>${skill.story[lang].map((p) => `<p>${p}</p>`).join('')}${project.links.length ? `<div class="links">${projectLinks(project, lang)}</div>` : ''}</div>${picture({ ...project, shot: project.phone ? null : project.shot }, lang, to, sizes)}</div>
<div class="sheet" style="margin-top:16px"><h2>${skillPage.questions[lang]}</h2><div class="ask">${skill.questions.map((q) => `<div><h3>${q.q[lang]}</h3><p>${q.a[lang]}</p></div>`).join('')}</div></div>
<section><div class="head"><h2>${skillPage.other[lang]}</h2></div>${skillCards(skills.filter((s) => s !== skill), lang, to)}</section></div>
${contact(lang)}`
}

const when = (item, lang) => `<p class="when">${item.from}${item.to ? ` – ${item.to === 'now' ? cv.now[lang] : item.to}` : ''}</p>`
const shown = (u) => u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
const cvHead = (item, lang) => `<div class="post"><h3>${item.role[lang]}, <span>${item.company}</span></h3>${when(item, lang)}</div>`

const cvJob = (job, lang) => `<li>${cvHead(job, lang)}${job.about ? `<p class="about">${job.link ? `<a href="${job.link}">${shown(job.link)}</a> ` : ''}${job.about[lang]}</p>` : ''}
<ul>${job.did.map(([name, text, stack, link]) => `<li>${name ? `<b>${link ? `<a href="${link}">${name}</a>` : words(name, lang)}.</b> ` : ''}${text[lang]}${stack ? ` <span class="with">${stack}</span>` : ''}</li>`).join('')}</ul>${job.stack ? `<p class="with">${job.stack}</p>` : ''}</li>`

const cvBody = (lang) => (to) => `<div class="text"><div class="bar-cv">${button(to(`cv/iskandar-qodirov-${lang}.pdf`), cv.download[lang], 'main', 'download')}</div>
<article class="cv"><header><div><h1>${esc(NAME[lang])}</h1><p>${cv.role[lang]}</p><p class="place">${cv.place[lang]}</p><ul class="reach" aria-label="${cv.contacts[lang]}">${[['', `${SITE}/${root(lang)}`], ...reach.slice(0, 3)].map(([name, u]) => `<li><a href="${u}">${brands[name] ?? globe}<span>${shown(u)}</span></a></li>`).join('')}</ul></div><img src="${to('img/iskandar-qodirov.jpg')}?${stamp}" width="1000" height="1000" alt="${esc(NAME[lang])}"></header>
<p class="summary">${cv.summary[lang]}</p>
<section><h2>${cv.experience[lang]}</h2><ol class="jobs">${cv.jobs.map((job) => cvJob(job, lang)).join('')}</ol></section>
<section><h2>${cv.skills[lang]}</h2><dl>${cv.groups.map(([name, list]) => `<div><dt>${words(name, lang)}</dt><dd>${words(list, lang)}</dd></div>`).join('')}</dl></section>
<section><h2>${cv.studies[lang]}</h2><ol class="jobs short">${cv.courses.map((c) => `<li>${cvHead(c, lang)}</li>`).join('')}</ol></section>
<section><h2>${cv.languages[lang]}</h2><p>${cv.speaks[lang]}</p></section>
</article></div>`

/* ---------- everything together ---------- */

const write = async (path, text) => {
  await mkdir(dirname(join(out, path)), { recursive: true })
  await writeFile(join(out, path), text)
}

await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })
await cp(join(here, 'src'), out, { recursive: true, filter: (f) => !/(try|card)\.html$/.test(f) })
await mkdir(join(out, 'fonts'), { recursive: true })
for (const [family, part] of [['inter', 'latin'], ['inter', 'cyrillic'], ['inter', 'cyrillic-ext'], ['inter-tight', 'latin'], ['inter-tight', 'cyrillic'], ['inter-tight', 'cyrillic-ext'], ['geist-mono', 'latin'], ['geist-mono', 'cyrillic']]) {
  await cp(join(here, `node_modules/@fontsource-variable/${family}/files/${family}-${part}-wght-normal.woff2`), join(out, `fonts/${family}-${part}.woff2`))
}
for (const family of ['inter', 'inter-tight', 'geist-mono']) await cp(join(here, `node_modules/@fontsource-variable/${family}/LICENSE`), join(out, `fonts/LICENSE-${family}.txt`))
await write('favicon.svg', favicon)
await sharp(Buffer.from(favicon), { density: 600 }).resize(48).png().toFile(join(out, 'favicon-48.png'))
await sharp(Buffer.from(favicon.replace('rx="7"', 'rx="0"')), { density: 900 }).resize(180).png().toFile(join(out, 'apple-touch-icon.png'))

const sizes = {}
for (const f of await readdir(join(out, 'img'))) if (f.endsWith('.webp')) { const m = await sharp(join(out, 'img', f)).metadata(); sizes[f.slice(0, -5)] = [m.width, m.height] }
const files = ['img/iskandar-qodirov.webp', 'style.css', 'js/site.js', 'js/city.js', 'js/street.js', 'js/pixel.js', 'js/desk.js']
const stamp = createHash('sha1').update((await Promise.all(files.map((f) => readFile(join(out, f), 'latin1')))).join('')).digest('hex').slice(0, 8)
// the pictures' scripts carry the stamp too, or a browser could mix an old one with a new one
for (const f of files.filter((f) => f.startsWith('js/'))) await writeFile(join(out, f), (await readFile(join(out, f), 'utf8')).replace(/'\.\/(\w+)\.js'/g, `'./$1.js?${stamp}'`))

for (const lang of LANGS) for (const page of pages) {
  const body = page.key === 'home' ? homePage(lang, sizes) : page.key === 'cv' ? cvBody(lang) : skillBody(page.skill, lang, sizes)
  await write(`${page.path(lang)}index.html`, layout(page, lang, stamp, body))
}
await write('404.html', layout({ key: 'lost', path: () => '', title: ui.lost, description: ui.lostText }, 'en', stamp, () => `<div class="text lost"><h1>${ui.lost.en}</h1><p>${ui.lostText.en}</p><p lang="uz">${ui.lost.uz}. ${ui.lostText.uz}</p><p lang="ru">${ui.lost.ru}. ${ui.lostText.ru}</p>${button('/', ui.home.en, 'main')}</div>`)
  .replace(/(href|src)="(?!https?:|\/|#|mailto)(\.\/)?([^"]*)"/g, '$1="/$3"').replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, '').replace('<meta name="theme-color"', '<meta name="robots" content="noindex">\n<meta name="theme-color"').replace(/<script type="application\/ld\+json">.*?<\/script>\n/, ''))

const urls = pages.flatMap((page) => LANGS.map((lang) => `<url><loc>${SITE}/${page.path(lang)}</loc><lastmod>${today}</lastmod>${LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}/${page.path(l)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/${page.path('en')}"/></url>`))
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
await write('CNAME', 'iskandari.com')
await write('.nojekyll', '')
console.log(`${pages.length * LANGS.length} pages, stamp ${stamp}`)
