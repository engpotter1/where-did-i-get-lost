import { chromium } from 'playwright-core'
const URL = 'https://where-did-i-get-lost.vercel.app/'
const OUT = '/downloads/intro-live'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'ar-EG' })
const p = await ctx.newPage()
const errs = []
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) })
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message))

await p.goto(URL, { waitUntil: 'networkidle' })
await p.waitForTimeout(900); await p.screenshot({ path: `${OUT}/v2-1.png` })
await p.waitForTimeout(1000); await p.screenshot({ path: `${OUT}/v2-2.png` })
await p.waitForTimeout(1200); await p.screenshot({ path: `${OUT}/v2-3.png` })
const shown1 = await p.evaluate(() => !!document.querySelector('[data-intro]'))
console.log('intro on first load:', shown1)
// no auto dismiss after 12s
await p.waitForTimeout(12000)
const stillThere = await p.evaluate(() => !!document.querySelector('[data-intro]'))
console.log('still there after 12s (should be true):', stillThere)
// skip button
await p.getByRole('button', { name: /تخطي/ }).click()
await p.waitForTimeout(1200)
const gone = await p.evaluate(() => !!document.querySelector('[data-intro]'))
console.log('after skip, intro gone (should be false):', gone)
await p.screenshot({ path: `${OUT}/v2-home.png` })
// reload -> intro again
await p.reload({ waitUntil: 'networkidle' })
await p.waitForTimeout(1500)
const onReload = await p.evaluate(() => !!document.querySelector('[data-intro]'))
console.log('intro on reload (should be true):', onReload)
await p.screenshot({ path: `${OUT}/v2-reload.png` })
console.log('errors:', JSON.stringify(errs.slice(0,4)))
await b.close()
