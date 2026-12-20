import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
const p = await b.newPage()
await p.goto('https://engpotter1.github.io/where-did-i-get-lost/demo.mp4', { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(2500)
const r = await p.evaluate(() => {
  const v = document.querySelector('video')
  return v ? { found: true, duration: v.duration, readyState: v.readyState, w: v.videoWidth, h: v.videoHeight, paused: v.paused } : { found: false }
})
console.log(JSON.stringify(r))
await b.close()
