import { chromium } from 'playwright-core'
const BASE = process.env.BASE || 'http://localhost:4173'
const OUT = process.env.OUT || '/downloads/intro-fit'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
const sizes = [[360,640,'w360'],[390,844,'w390'],[414,896,'w414'],[1440,900,'desk']]
for (const [w,h,tag] of sizes) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor: 2, locale:'ar-EG' })
  const p = await ctx.newPage()
  await p.goto(BASE, { waitUntil:'networkidle' })
  await p.waitForTimeout(5200)
  const info = await p.evaluate(() => {
    const root = document.querySelector('[data-intro]')
    const out = { scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, bad: [] }
    if (!root) return out
    const vw = window.innerWidth, vh = window.innerHeight
    for (const el of root.querySelectorAll('*')) {
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      if (r.left < -0.5 || r.right > vw + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) {
        out.bad.push({ tag: el.tagName, cls: String(el.className).slice(0, 26), l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom) })
      }
    }
    out.bad = out.bad.slice(0, 6)
    return out
  })
  console.log(tag, JSON.stringify(info))
  await p.screenshot({ path: `${OUT}/${tag}.png` })
  await ctx.close()
}
await b.close()
