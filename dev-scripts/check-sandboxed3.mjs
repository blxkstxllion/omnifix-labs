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
await new Promise(r => server.listen(8936, r));

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto('http://localhost:8936/wrapper.html');
await page.waitForTimeout(2000);

const frame = page.frames().find(f => f !== page.mainFrame());
let rootLen = -1, text = '';
if (frame) {
  rootLen = await frame.evaluate(() => document.getElementById('root')?.innerHTML?.length || 0);
  text = await frame.evaluate(() => document.body.innerText.slice(0, 300));
}
console.log('frame root innerHTML length:', rootLen);
console.log('visible text sample:', JSON.stringify(text));
console.log('errors:', JSON.stringify(errors));
await page.screenshot({ path: '/root/omnifixlabs/screenshots/sandboxed-preview-check.png' });
await browser.close();
server.close();
