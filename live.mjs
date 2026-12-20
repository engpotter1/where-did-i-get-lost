import { chromium } from 'playwright-core'
const URL = 'https://engpotter1.github.io/where-did-i-get-lost/'
const OUT = '/downloads/live-shots'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
const errs = []

async function run(w, h, tag, dpr = 2) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, locale: 'ar-EG' })
  const page = await ctx.newPage()
  page.on('console', m => { if (m.type() === 'error') errs.push(`${tag}: ${m.text()}`) })
  page.on('pageerror', e => errs.push(`${tag} PAGEERROR: ${e.message}`))
  page.on('requestfailed', r => errs.push(`${tag} REQFAIL: ${r.url()} ${r.failure()?.errorText}`))
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  await page.screenshot({ path: `${OUT}/${tag}-1-intro.png` })
  await page.mouse.click(Math.floor(w / 2), Math.floor(h / 2))
  await page.waitForTimeout(1400)
  await page.screenshot({ path: `${OUT}/${tag}-2-home.png` })
  await page.getByText('تفاضل: قاعدة السلسلة').first().click()
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${tag}-3-analyze.png` })
  await page.getByRole('button', { name: /يلا نسأل/ }).click()
  await page.waitForTimeout(800)
  await page.getByRole('button', { name: /مش عارف/ }).click()
  await page.waitForTimeout(1100)
  await page.screenshot({ path: `${OUT}/${tag}-4-note.png` })
  await page.getByRole('button', { name: /خلاص، وقف هنا/ }).click()
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/${tag}-5-result.png` })
  const info = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, title: document.title }))
  console.log(tag, JSON.stringify(info))
  await ctx.close()
}

await run(1440, 900, 'desktop', 1)
await run(390, 844, 'mobile', 2)
await browser.close()
console.log('errors:', JSON.stringify([...new Set(errs)].slice(0, 8)))
