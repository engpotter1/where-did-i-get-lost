import { chromium } from 'playwright-core'
const URL = 'https://where-did-i-get-lost.vercel.app/'
const OUT = '/downloads/intro-live'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })

// 1) fresh visit: intro must appear
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'ar-EG' })
  const p = await ctx.newPage()
  await p.goto(URL, { waitUntil: 'networkidle' })
  for (const t of [900, 1900, 2900, 3900]) {
    await p.waitForTimeout(t === 900 ? 900 : 1000)
    await p.screenshot({ path: `${OUT}/fresh-${t}.png` })
  }
  const hasIntro = await p.evaluate(() => !!document.querySelector('.paper'))
  console.log('fresh visit intro present:', hasIntro)
  // close it, then check it does not come back on reload
  await p.mouse.click(700, 450)
  await p.waitForTimeout(1200)
  await p.reload({ waitUntil: 'networkidle' })
  await p.waitForTimeout(1500)
  const afterReload = await p.evaluate(() => !!document.querySelector('.paper'))
  console.log('second visit intro present (should be false):', afterReload)
  // footer replay button exists
  const btn = await p.evaluate(() => [...document.querySelectorAll('button')].some(b => b.textContent.includes('شوف الانترو')))
  console.log('footer replay button present:', btn)
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await p.waitForTimeout(800)
  await p.screenshot({ path: `${OUT}/footer.png` })
  await ctx.close()
}

// 2) ?intro=1 must force it
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'ar-EG' })
  await ctx.addInitScript(() => { localStorage.setItem('wdigl.intro.v1', 'true') })
  const p = await ctx.newPage()
  await p.goto(URL + '?intro=1', { waitUntil: 'networkidle' })
  await p.waitForTimeout(2000)
  const forced = await p.evaluate(() => !!document.querySelector('.paper'))
  console.log('?intro=1 forced intro present:', forced)
  await p.screenshot({ path: `${OUT}/forced.png` })
  await ctx.close()
}

// 3) mobile fresh
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'ar-EG' })
  const p = await ctx.newPage()
  await p.goto(URL, { waitUntil: 'networkidle' })
  await p.waitForTimeout(2400)
  await p.screenshot({ path: `${OUT}/mobile-fresh.png` })
  await ctx.close()
}
await b.close()
console.log('done')
