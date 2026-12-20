import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
for (const [w,h,tag] of [[390,844,'m390'],[1440,900,'d1440']]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor: 1, locale:'ar-EG' })
  const p = await ctx.newPage()
  const errs = []
  p.on('console', m => { if (m.type()==='error') errs.push(m.text()) })
  p.on('pageerror', e => errs.push('PAGEERROR '+e.message))
  await p.goto('https://where-did-i-get-lost.vercel.app/', { waitUntil:'networkidle' })
  await p.waitForTimeout(600)
  await p.getByRole('button', { name: /تخطي/ }).click()
  await p.waitForTimeout(2200)
  const info = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
  await p.screenshot({ path: `/downloads/live-final/full-${tag}.png`, fullPage: true })
  console.log(tag, JSON.stringify(info), 'errors:', JSON.stringify(errs.slice(0,3)))
  await ctx.close()
}
await b.close()
