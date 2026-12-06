// Draws public/og.jpg, the 1200×630 link-preview image (#90), from the LGU
// config, the seal, and the White Portal tokens. Run `pnpm og:image` after the
// brand, name, or seal changes, and commit the image. Uses the installed
// Playwright Chromium, so the headline is set in the real Inter Tight.
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { lgu } from '../src/config/lgu.ts';

const asDataUrl = (path, type) =>
  `data:${type};base64,${readFileSync(new URL(path, import.meta.url)).toString('base64')}`;

const seal = asDataUrl('../src/assets/seal.png', 'image/png');
const font = asDataUrl(
  '../node_modules/@fontsource/inter-tight/files/inter-tight-latin-800-normal.woff2',
  'font/woff2',
);
const escape = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

const html = `<!doctype html><html><head><style>
@font-face { font-family: 'Inter Tight'; font-weight: 800; src: url(${font}) format('woff2'); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #00226e; color: #fff; overflow: hidden;
  font-family: system-ui, sans-serif; display: grid; grid-template-columns: 400px 1fr;
  align-items: center; gap: 64px; padding: 0 80px; position: relative; }
body::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 14px; background: #fcd116; }
img { width: 400px; height: 400px; clip-path: circle(50%); }
h1 { font: 800 112px/0.95 'Inter Tight'; letter-spacing: -0.04em; }
p.place { font: 800 48px/1.05 'Inter Tight'; letter-spacing: -0.03em; color: #fcd116; margin-top: 18px; }
p.note { font-size: 26px; line-height: 1.4; color: #dbe6ff; margin-top: 34px; max-width: 560px; }
</style></head><body>
<img src="${seal}" alt="">
<div>
  <h1>${escape(lgu.brand)}</h1>
  <p class="place">${escape(`${lgu.name}, ${lgu.province}`)}</p>
  <p class="note">Unofficial service guides, each cited to the ${escape(lgu.charter.title)}.</p>
</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({
  path: new URL('../public/og.jpg', import.meta.url).pathname,
  type: 'jpeg',
  quality: 85,
});
await browser.close();
console.log('Wrote public/og.jpg');
