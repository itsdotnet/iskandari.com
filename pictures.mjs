// Pictures for links in chats and the CV as PDF, made from the finished pages:
// node build.mjs && node pictures.mjs && node build.mjs. Needs Edge or Chromium on the computer.
import { spawn } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { PDFDocument } from 'pdf-lib'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { LANGS, NAME, cv, ui } from './content.mjs'

const port = 4713
const server = spawn(process.execPath, ['serve.mjs', 'docs', String(port)], { stdio: 'ignore' })
await new Promise((done) => setTimeout(done, 600))
const browser = await chromium.launch({ channel: 'msedge' })
await mkdir('src/cv', { recursive: true })
for (const lang of LANGS) {
  const root = `http://localhost:${port}/${lang === 'en' ? '' : `${lang}/`}`
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, locale: 'en-US', colorScheme: 'light' })
  await page.goto(root)
  await page.addStyleTag({ content: `.top,.go,.bar{display:none!important}.wrap{width:100%!important}.city{height:630px!important;border-radius:0!important}
    .city-text{left:64px!important;top:56px!important;max-width:900px!important}.city-text .role{font-size:26px!important}.city h1{font-size:92px!important}.city .lead{font-size:30px!important;max-width:20.4em!important}` })
  await page.evaluate(() => { const b = document.createElement('p'); b.textContent = 'iskandari.com'; b.style.cssText = 'position:absolute;right:48px;top:56px;font:560 26px Inter'; document.querySelector('.city').append(b) })
  await page.waitForTimeout(800)
  await page.evaluate(() => { document.querySelector('[data-pause]').click(); document.querySelector('[data-city]').jump(3, 1135) })
  await page.waitForTimeout(300)
  await sharp(await page.screenshot()).jpeg({ quality: 88, mozjpeg: true }).toFile(`src/img/og-${lang}.jpg`)
  await page.goto(`${root}cv/`)
  await page.evaluate(() => document.fonts.ready)
  const pdf = await PDFDocument.load(await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true }), { updateMetadata: false })
  pdf.setTitle(cv.title[lang]); pdf.setAuthor(NAME[lang]); pdf.setSubject(cv.role[lang]); pdf.setCreator('iskandari.com')
  pdf.setKeywords(cv.groups.flatMap(([, list]) => (typeof list === 'string' ? list : list[lang]).split(', ')))
  await writeFile(`src/cv/iskandar-qodirov-${lang}.pdf`, await pdf.save())
  await page.close()

  const city = { en: 'Tashkent', uz: 'Toshkent', ru: 'Ташкент' }[lang], role = ui.role[lang].split(' · ')[0]
  const table = await browser.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2 })
  await table.route('**/card', async (r) => r.fulfill({ contentType: 'text/html', body: (await readFile('src/card.html', 'utf8')).replace('{city}', city).replace('{role}', role).replace('{name}', NAME[lang]) }))
  await table.goto(`http://localhost:${port}/card`)
  await table.evaluate(() => document.fonts.ready)
  const card = await table.screenshot({ omitBackground: true })
  await sharp({ create: { width: 2400, height: 1260, channels: 3, background: '#e9ebe8' } }).composite([{ input: card, left: 200, top: 54 }]).toBuffer({ resolveWithObject: true })
    .then(({ data, info }) => sharp(data, { raw: info }).resize(1200, 630).jpeg({ quality: 90, mozjpeg: true }).toFile(`src/img/card-${lang}.jpg`))
  if (lang === 'en') await sharp(card).extract({ left: 88, top: 56, width: 1824, height: 1120 }).webp({ quality: 90, alphaQuality: 90 }).toFile('src/img/card.webp')
  await table.close()
}
await browser.close()
server.kill()
