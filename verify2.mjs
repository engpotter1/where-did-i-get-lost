import { chromium } from 'playwright-core'
const BASE = process.env.BASE || 'http://localhost:4173'
const OUT = process.env.OUT || '/downloads/verify2'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
for (const [w,h,tag] of [[1440,960,'d'],[390,844,'m']]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor: 1, locale:'ar-EG' })
  const p = await ctx.newPage()
  const errs = []
  p.on('console', m => { if (m.type()==='error') errs.push(m.text()) })
  p.on('pageerror', e => errs.push('PAGEERROR '+e.message))
  await p.goto(BASE, { waitUntil:'networkidle' })
  await p.waitForTimeout(500)
  await p.getByRole('button', { name: /تخطي/ }).click()
  await p.waitForTimeout(600)
  await p.getByText('تفاضل: قاعدة السلسلة').first().click()
  await p.waitForTimeout(700)
  const analyzeLeaks = await p.evaluate(() => /تحديد الدالة المركبة|قاعدة السلسلة|قاعدة القوى/.test(document.body.innerText))
  await p.screenshot({ path: `${OUT}/${tag}-analyze.png`, fullPage: true })
  await p.getByRole('button', { name: /يلا نسأل/ }).click()
  await p.waitForTimeout(600)
  const quizLeaks = await p.evaluate(() => /تحديد الدالة المركبة/.test(document.body.innerText))
  await p.screenshot({ path: `${OUT}/${tag}-quiz.png` })
  // keyboard: press 1 to answer
  await p.keyboard.press('1')
  await p.waitForTimeout(700)
  await p.screenshot({ path: `${OUT}/${tag}-answered.png` })
  // stop and see result
  const stop = p.getByRole('button', { name: /خلاص، وقف هنا/ })
  if (await stop.count()) { await stop.click() } else { await p.getByRole('button', { name: /الخطوة اللي بعدها/ }).click(); }
  await p.waitForTimeout(900)
  await p.screenshot({ path: `${OUT}/${tag}-result.png`, fullPage: true })
  // grade exercise
  const show = p.getByRole('button', { name: /شوف الحل/ })
  if (await show.count()) {
    await show.click(); await p.waitForTimeout(400)
    await p.getByRole('button', { name: /حليتها صح/ }).click(); await p.waitForTimeout(400)
  }
  await p.getByRole('button', { name: /مسألة جديدة/ }).click()
  await p.waitForTimeout(900)
  const mapShown = await p.evaluate(() => /خريطة مهاراتك/.test(document.body.innerText))
  const sw = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth])
  await p.screenshot({ path: `${OUT}/${tag}-home-map.png`, fullPage: true })
  console.log(tag, { analyzeLeaks, quizLeaks, mapShown, sw, errs: errs.slice(0,3) })
  await ctx.close()
}
await b.close()
