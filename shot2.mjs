import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
for (const [w,h,tag] of [[1440,960,'d'],[390,844,'m']]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor: 2, locale:'ar-EG' })
  await ctx.addInitScript(() => { localStorage.setItem('wdigl.intro.v1','true'); localStorage.setItem('wdigl.lang.v1','"ar"') })
  const p = await ctx.newPage()
  await p.goto('http://localhost:4173', { waitUntil:'networkidle' })
  await p.waitForTimeout(2200)
  await p.screenshot({ path: `/downloads/polish-shots/${tag}-home.png` })
  await ctx.close()
}
await b.close(); console.log('ok')
