// Captures the "Thông tin chung" screens for the sideways card flow: About iKame, a product detail page, the usage guide.
// source: the deployed product, override with SHOWCASE_URL. Usage: node capture-info.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
await p.clock.setFixedTime(new Date('2026-11-27T08:12:00'));
const U = process.env.SHOWCASE_URL || 'https://my-ikame-v2.vercel.app';
const go = async (r) => {
  await p.goto(U + r, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2200);  // not networkidle: /support streams a video
  if (await p.locator('vite-error-overlay').count()) throw new Error('Vite error overlay on ' + r);
  await p.addStyleTag({ content: '[aria-label^="Mở Trợ lý AI"]{display:none!important} html{scroll-behavior:auto!important} video{visibility:hidden}' });
  // warm-up pass so reveal-on-scroll sections are already visible
  const max = await p.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
  for (let y = 0; y <= max; y += 700) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(350); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
  return max;
};
const at = async (name, y) => { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(900); await p.screenshot({ path: `assets/${name}.png` }); };
const topOf = (text) => p.evaluate((text) => {
  const el = [...document.querySelectorAll('h1,h2,h3')].find((h) => h.textContent.includes(text));
  return el ? Math.round(el.getBoundingClientRect().top + scrollY) : -1;
}, text);
const meta = {};

meta.aboutMax = await go('/support/about');
meta.aboutHeads = await p.evaluate(() => [...document.querySelectorAll('h1,h2')].map((h) => [h.textContent.trim().slice(0, 36), Math.round(h.getBoundingClientRect().top + scrollY)]));
await at('info-about-1', 0);
const kim = await topOf('Kim chỉ nam'); await at('info-about-2', Math.max(0, kim - 150));

meta.productMax = await go('/product/icheck');
meta.productHeads = await p.evaluate(() => [...document.querySelectorAll('h1,h2')].map((h) => [h.textContent.trim().slice(0, 36), Math.round(h.getBoundingClientRect().top + scrollY)]));
await at('info-product-1', 0);
const team = await topOf('Chấm công tức thì'); await at('info-product-2', Math.max(0, team - 170));

meta.guideMax = await go('/support');
meta.guideHeads = await p.evaluate(() => [...document.querySelectorAll('h1,h2')].map((h) => [h.textContent.trim().slice(0, 36), Math.round(h.getBoundingClientRect().top + scrollY)]));
const day = await topOf('Một ngày làm việc'); await at('info-guide-1', Math.max(0, day - 130));
const ai = await topOf('Trợ lý AI hiểu việc'); await at('info-guide-2', Math.max(0, ai - 150));
console.log(JSON.stringify(meta));
await b.close();
