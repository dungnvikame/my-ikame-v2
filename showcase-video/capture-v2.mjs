// Captures the publish-your-app studio and the freshly published app in the Apps Hub grid.
// source: the deployed product, override with SHOWCASE_URL. Usage: node capture-v2.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
await p.clock.setFixedTime(new Date('2026-11-27T08:12:00'));
const U = process.env.SHOWCASE_URL || 'https://my-ikame-v2.vercel.app';
const shot = (n) => p.screenshot({ path: `assets/${n}.png` });
const go = async (r, w = 1000) => {
  await p.goto(U + r, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(w);
  if (await p.locator('vite-error-overlay').count()) throw new Error('Vite error overlay on ' + r);
};
const box = async (loc) => { const r = await loc.boundingBox(); return r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
const meta = {};

// Publish-your-app studio, opened from the closing banner of the Apps Hub
await go('/apps', 1500);
await p.addStyleTag({ content: '[aria-label^="Mở Trợ lý AI"]{display:none!important} html{scroll-behavior:auto!important}' });
const max = await p.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
for (let y = 0; y <= max; y += 800) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(500); }
await p.evaluate((y) => scrollTo(0, y), max); await p.waitForTimeout(800);
meta.appsMax = max;
const cta = p.getByRole('button', { name: /Đưa sản phẩm của bạn lên My iKame/ }).first();
meta.publishCta = await box(cta);
await cta.click(); await p.waitForTimeout(700);
const form = p.locator('#custom-app-form');
meta.fields = await form.locator('input, textarea').evaluateAll((els) => els.map((e) => [e.tagName, e.type, e.placeholder, e.value]));
const texts = form.locator('input[type=text], input:not([type]), input[type=url]');
await texts.nth(0).fill('iLunch · Đặt cơm trưa');
await texts.nth(1).fill('https://ilunch.ikame.vn');
await form.locator('textarea').first().fill('Gom đơn cơm trưa của cả team trong 30 giây, tự chia tiền và nhắc thanh toán.');
await p.waitForTimeout(500);
await p.mouse.move(40, 880);
await shot('apps-publish');
meta.submit = await box(p.locator('button[form=custom-app-form]'));
await p.locator('button[form=custom-app-form]').click(); await p.waitForTimeout(1500);
meta.afterScroll = await p.evaluate(() => scrollY);
const card = p.locator('.gprod-card-title', { hasText: 'iLunch' }).first();
meta.cardCount = await p.getByText('iLunch · Đặt cơm trưa').count();
if (meta.cardCount) {
  // The card sits in a continuously animated strip, so position it by hand instead of scrollIntoViewIfNeeded.
  meta.cards = await p.getByText('iLunch · Đặt cơm trưa').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), e.closest('[class]')?.className]; }));
  await card.evaluate((e) => scrollTo(0, e.getBoundingClientRect().top + scrollY - 420)); await p.waitForTimeout(1200);
  meta.card = await box(card); meta.cardScroll = await p.evaluate(() => scrollY);
}
await shot('apps-published');
console.log(JSON.stringify(meta, null, 1));
await b.close();
