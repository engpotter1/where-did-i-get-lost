import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
const ctx = await b.newContext({ viewport:{width:1440,height:960}, locale:'ar-EG' })
const p = await ctx.newPage()
await p.goto('http://localhost:4173', { waitUntil:'networkidle' })
await p.waitForTimeout(400)
await p.getByRole('button', { name: /تخطي/ }).click()
await p.waitForTimeout(500)
await p.getByText('نهايات: صفر على صفر').first().click()
await p.waitForTimeout(500)
await p.getByRole('button', { name: /يلا نسأل/ }).click()
await p.waitForTimeout(500)
for (const key of ['1','2','3','4']) {
  await p.keyboard.press(key)
  await p.waitForTimeout(600)
  const txt = await p.evaluate(() => document.body.innerText)
  const wrong = /مهارة تانية/.test(txt)
  const right = /صح\./.test(txt)
  console.log('key', key, 'correct:', right, 'distractor-explained:', wrong)
  if (wrong) { await p.screenshot({ path: '/downloads/verify3/distractor.png' }); break }
  if (right) { await p.getByRole('button', { name: /الخطوة اللي بعدها/ }).click(); await p.waitForTimeout(500) }
}
await b.close()
