import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
for (const [w,h,tag] of [[1440,900,'d'],[390,844,'m']]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor: 1, locale:'ar-EG' })
  await ctx.addInitScript(() => { localStorage.setItem('wdigl.lang.v1','"ar"') })
  const p = await ctx.newPage()
  await p.goto('http://localhost:4173', { waitUntil:'networkidle' })
  for (const t of [1200, 2600, 4200, 6200]) {
    await p.waitForTimeout(t === 1200 ? 1200 : t - (t === 2600 ? 1200 : t === 4200 ? 2600 : 4200))
    await p.screenshot({ path: `/downloads/intro-shots/${tag}-${t}.png` })
  }
  await ctx.close()
}
await b.close()
console.log('ok')
