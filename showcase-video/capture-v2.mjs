// Captures for the v2 beats: role-based Home, AI request receipt + "Đề xuất của tôi", and the publish-your-app studio.
// Dev server must run on :5175. Usage: node capture-v2.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
const U = 'http://localhost:5175';
const shot = (n) => p.screenshot({ path: `assets/${n}.png` });
const go = async (r, w = 1000) => {
  await p.goto(U + r, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(w);
  if (await p.locator('vite-error-overlay').count()) throw new Error('Vite error overlay on ' + r);
};
const box = async (loc) => { const r = await loc.boundingBox(); return r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
const meta = {};

// 1) Role-based Home
await go('/home?lens=ikamer_new', 1200); await shot('home-new');
await go('/home?lens=manager', 1200); await shot('home-manager');

// 2) AI leave request: confirm -> receipt, then the request listed in "Đề xuất của tôi"
await go('/home');
await p.keyboard.press('/'); await p.waitForTimeout(600);
await p.keyboard.type('Xin nghỉ phép chiều thứ 6 và kiểm tra lịch họp'); await p.waitForTimeout(400);
await p.keyboard.press('Enter'); await p.waitForTimeout(2200);
const sc = p.locator('.gai-scroll');
await sc.evaluate((e) => { e.style.scrollBehavior = 'auto'; e.scrollTop = e.scrollHeight; }); await p.waitForTimeout(300);
meta.before = await sc.evaluate((e) => [e.scrollHeight, e.clientHeight, e.scrollTop]);
await p.getByRole('button', { name: /Xác nhận gửi/ }).first().click(); await p.waitForTimeout(1800);
await sc.evaluate((e, y) => { e.scrollTop = y; }, meta.before[2]); await p.waitForTimeout(300);
meta.after = await sc.evaluate((e) => [e.scrollHeight, e.clientHeight, e.scrollTop]);
meta.receipt = await box(p.getByText(/Đã gửi lúc/).first());
await shot('ai-sent');
await p.keyboard.press('Escape'); await p.waitForTimeout(500);
meta.reqNav = await box(p.getByRole('link', { name: /Đề xuất của tôi/ }).first());
await p.getByRole('link', { name: /Đề xuất của tôi/ }).first().click(); await p.waitForTimeout(1300);
meta.reqUrl = p.url();
await shot('requests-sent');

// 3) Publish-your-app studio, opened from the closing banner of the Apps Hub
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
await shot('apps-publish-empty');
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
