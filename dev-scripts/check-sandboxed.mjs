import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import path from 'path';

const server = createServer(async (req, res) => {
  try {
    const filePath = path.join('/root/omnifixlabs/frontend', decodeURIComponent(req.url));
    const content = await readFile(filePath);
    res.writeHead(200);
    res.end(content);
  } catch (e) {
    res.writeHead(404);
    res.end('not found');
  }
});
await new Promise(r => server.listen(8934, r));

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console.error: ' + m.text()); });
page.on('frameattached', frame => {
  frame.on('pageerror', e => errors.push('frame pageerror: ' + e.message));
});
await page.goto('http://localhost:8934/wrapper.html');
await page.waitForTimeout(2000);

const frame = page.frames().find(f => f !== page.mainFrame());
let rootLen = -1, bg = '';
if (frame) {
  try {
    rootLen = await frame.evaluate(() => document.getElementById('root')?.innerHTML?.length || 0);
    bg = await frame.evaluate(() => getComputedStyle(document.body).backgroundColor);
  } catch (e) {
    errors.push('eval error: ' + e.message);
  }
}
console.log('frame root innerHTML length:', rootLen);
console.log('frame bg:', bg);
console.log('errors:', JSON.stringify(errors, null, 2));
await page.screenshot({ path: '/tmp/sandboxed-check.png' });
await browser.close();
server.close();
