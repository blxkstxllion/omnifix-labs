import { chromium } from 'playwright'
import fs from 'fs'

const BASE = 'http://127.0.0.1:4173'
const outDir = '/root/omnifixlabs/screenshots'
fs.mkdirSync(outDir, { recursive: true })

const pages = [
  ['/', 'home'],
  ['/explore', 'explore'],
  ['/software', 'software'],
  ['/software/gbc-lims', 'software-detail'],
  ['/downloads', 'downloads'],
  ['/studio', 'studio'],
  ['/studio/photoshop-design-collection', 'design-detail'],
  ['/cad', 'cad'],
  ['/audio', 'audio'],
  ['/audio/drill-instrumental-01', 'audio-detail'],
  ['/library', 'library'],
  ['/library/digital-productivity-guide', 'publication-detail'],
  ['/resources', 'resources'],
  ['/technical', 'technical'],
  ['/engineering', 'engineering'],
  ['/about', 'about'],
  ['/contact', 'contact'],
  ['/search?q=lims', 'search'],
  ['/nonexistent', '404'],
  ['/admin/login', 'admin-login'],
]

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' })
const errors = []

for (const viewport of [{ w: 1440, h: 900, tag: 'desktop' }, { w: 390, h: 844, tag: 'mobile' }]) {
  const context = await browser.newContext({ viewport: { width: viewport.w, height: viewport.h } })
  const page = await context.newPage()
  page.on('pageerror', (err) => errors.push(`[${viewport.tag}] pageerror on current nav: ${err.message}`))
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`[${viewport.tag}] console.error: ${msg.text()}`) })

  for (const [path, name] of pages) {
    try {
      await page.goto(BASE + path, { waitUntil: 'networkidle', timeout: 15000 })
      await page.waitForTimeout(200)
      await page.screenshot({ path: `${outDir}/${viewport.tag}-${name}.png`, fullPage: viewport.tag === 'desktop' ? false : true })
    } catch (e) {
      errors.push(`[${viewport.tag}] FAILED to load ${path}: ${e.message}`)
    }
  }
  await context.close()
}

// Admin flow: login then dashboard + content management (desktop only)
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  page.on('pageerror', (err) => errors.push(`[admin] pageerror: ${err.message}`))
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`[admin] console.error: ${msg.text()}`) })
  await page.goto(BASE + '/admin/login', { waitUntil: 'networkidle', timeout: 15000 })
  await page.fill('input[type=password]', 'omnifix-admin')
  await page.click('button[type=submit]')
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${outDir}/desktop-admin-dashboard.png` })
  await page.goto(BASE + '/admin/content', { waitUntil: 'networkidle', timeout: 15000 })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${outDir}/desktop-admin-content.png`, fullPage: true })
  await page.goto(BASE + '/admin/analytics', { waitUntil: 'networkidle', timeout: 15000 })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${outDir}/desktop-admin-analytics.png` })
  await context.close()
} catch (e) {
  errors.push(`[admin] FAILED admin flow: ${e.message}`)
}

await browser.close()

fs.writeFileSync(`${outDir}/errors.log`, errors.join('\n') || 'NO ERRORS')
console.log('DONE')
console.log(errors.length ? errors.join('\n') : 'NO CONSOLE/PAGE ERRORS')
