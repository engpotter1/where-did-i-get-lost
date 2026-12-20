import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
for (const [w,h,tag] of [[1440,960,'d'],[390,844,'m']]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor: 1, locale:'ar-EG' })
  const p = await ctx.newPage()
  await p.goto('http://localhost:4173', { waitUntil:'networkidle' })
  await p.waitForTimeout(700)
  await p.getByRole('button', { name: /تخطي/ }).click()
  await p.waitForTimeout(2600)
  await p.screenshot({ path: `/downloads/polish-shots/full-${tag}.png`, fullPage: true })
  await ctx.close()
}
await b.close(); console.log('ok')
