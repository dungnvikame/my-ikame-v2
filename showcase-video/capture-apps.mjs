// Apps Hub scroll captures: one viewport shot every 800px (page uses reveal-on-scroll, so full-page capture is blank).
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
await p.clock.setFixedTime(new Date('2026-11-27T08:12:00'));
await p.goto((process.env.SHOWCASE_URL || 'https://my-ikame-v2.vercel.app') + '/apps', { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
if (await p.locator('vite-error-overlay').count()) throw new Error('Vite error overlay');
await p.addStyleTag({ content: '[aria-label^="Mở Trợ lý AI"]{display:none!important} html{scroll-behavior:auto!important}' });
const max = await p.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
const ys = []; for (let y = 0; y < max; y += 800) ys.push(y); ys.push(max);
// warm-up pass so every reveal animation has fired
for (const y of ys) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(700); }
for (let i = 0; i < ys.length; i++) { await p.evaluate((y) => scrollTo(0, y), ys[i]); await p.waitForTimeout(900); await p.screenshot({ path: `assets/apps-s${i}.png` }); }
console.log(JSON.stringify(ys));
await b.close();
