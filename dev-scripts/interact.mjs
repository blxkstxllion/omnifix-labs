import { chromium } from 'playwright'

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' })
const errors = []
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, permissions: [] })
const page = await context.newPage()
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console.error: ' + m.text()) })
page.on('download', (d) => errors.push('DOWNLOAD OK: ' + d.suggestedFilename()))

await page.goto('http://127.0.0.1:4173/audio', { waitUntil: 'networkidle' })
// Click play on first audio card
const playBtn = page.locator('button[aria-label^="Play"]').first()
await playBtn.click()
await page.waitForTimeout(800)
const pauseVisible = await page.locator('button[aria-label^="Pause"]').count()
console.log('Play worked, pause buttons visible:', pauseVisible)
await page.screenshot({ path: '/root/omnifixlabs/screenshots/functional-playing.png' })

// Test global search overlay
await page.locator('button[aria-label="Search"]').click()
await page.waitForTimeout(200)
await page.keyboard.type('lims')
await page.waitForTimeout(400)
await page.screenshot({ path: '/root/omnifixlabs/screenshots/functional-search.png' })
await page.keyboard.press('Escape')

// Test a resource download (real blob download)
await page.goto('http://127.0.0.1:4173/resources', { waitUntil: 'networkidle' })
const [download] = await Promise.all([
  page.waitForEvent('download', { timeout: 5000 }).catch(() => null),
  page.locator('button:has-text("Download")').first().click(),
])
console.log('Download event fired:', !!download)

// Test mobile menu
await context.close()
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
const mpage = await mctx.newPage()
mpage.on('pageerror', (e) => errors.push('mobile pageerror: ' + e.message))
await mpage.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
await mpage.locator('button[aria-label="Open menu"]').click()
await mpage.waitForTimeout(300)
await mpage.screenshot({ path: '/root/omnifixlabs/screenshots/functional-mobile-menu.png' })
await mctx.close()

await browser.close()
console.log(errors.filter(e => !e.includes('TUNNEL')).join('\n') || 'NO ERRORS')
