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
await new Promise(r => server.listen(8935, r));

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const page = await browser.newPage();
page.on('pageerror', e => console.log('PAGEERROR:', e.message, '\nSTACK:', e.stack));
await page.goto('http://localhost:8935/wrapper.html');
await page.waitForTimeout(2000);
await browser.close();
server.close();
