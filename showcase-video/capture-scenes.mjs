// Sharp captures for the role, AI-agent and App Kit scenes (replacing the low-bitrate footage).
// The clock is pinned to a morning time so greetings, check-in and receipts tell one story.
// source: the deployed product, override with SHOWCASE_URL. Usage: node capture-scenes.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
await p.clock.setFixedTime(new Date('2026-11-27T08:12:00'));
const U = process.env.SHOWCASE_URL || 'https://my-ikame-v2.vercel.app';
const shot = (n) => p.screenshot({ path: `assets/${n}.png` });
const go = async (r, w = 1200) => {
  await p.goto(U + r, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(w);
  if (await p.locator('vite-error-overlay').count()) throw new Error('Vite error overlay on ' + r);
};
const box = async (loc) => { const r = await loc.boundingBox(); return r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
const meta = {};

// 1) One Home per role
await go('/home?lens=ikamer_new'); await shot('role-new');
await go('/home'); await shot('home');
await p.keyboard.press('/'); await p.waitForTimeout(600); await shot('cmd-open');
await p.keyboard.type('Xin nghỉ phép thứ 6 tuần này'); await p.waitForTimeout(500); await shot('cmd-typed');
await go('/home');
await p.getByText('Chấm công ngay').first().click(); await p.waitForTimeout(900); await shot('checkin');
await p.waitForTimeout(6000); await shot('role-staff');           // toast gone
await go('/manager/overview?lens=manager'); await shot('role-manager');

// 2) AI agent on the assistant page: thinking -> drafted request -> receipt -> listed in "Đề xuất của tôi"
await p.goto(U + '/assistant?prompt=' + encodeURIComponent('Xin nghỉ phép thứ 6 tuần này'), { waitUntil: 'load' });
await p.waitForTimeout(450); await shot('assist-think');
await p.waitForTimeout(3200);
const confirm = p.getByRole('button', { name: /Xác nhận gửi/ }).first();
await confirm.scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
meta.confirm = await box(confirm);
meta.card = await p.evaluate(() => {
  const btn = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Xác nhận gửi'));
  const out = []; let e = btn;
  for (let i = 0; i < 8 && e; i++) { e = e.parentElement; const r = e.getBoundingClientRect(); out.push([Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]); }
  return out;
});
await shot('assist-done');
await confirm.click(); await p.waitForTimeout(1500);
meta.receipt = await box(p.getByText(/Đã gửi lúc/).first());
await shot('assist-sent');
await p.getByRole('link', { name: /Đề xuất của tôi/ }).first().click(); await p.waitForTimeout(1500);
meta.reqRow = await p.evaluate(() => {
  const el = [...document.querySelectorAll('*')].find((x) => x.children.length === 0 && /Đơn xin nghỉ phép/.test(x.textContent));
  const out = []; let e = el;
  for (let i = 0; i < 5 && e; i++) { e = e.parentElement; const r = e.getBoundingClientRect(); out.push([Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]); }
  return out;
});
await shot('requests-sent');

// 3) Native integration standard (iKame App Kit) opened from the Apps Hub hero
await go('/apps', 1500);
await p.addStyleTag({ content: '[aria-label^="Mở Trợ lý AI"]{display:none!important}' });
const kitBtn = p.getByRole('button', { name: /Chuẩn tích hợp Native/ }).first();
meta.kitBtn = await box(kitBtn);
await kitBtn.click(); await p.waitForTimeout(800);
meta.kitCards = await p.evaluate(() => ['1. Design System', '2. Chuẩn trải nghiệm', '3. Codebase', '4. SSO'].map((t) => {
  const el = [...document.querySelectorAll('*')].find((x) => x.children.length === 0 && x.textContent.trim().startsWith(t));
  const out = []; let e = el;
  for (let i = 0; i < 4 && e; i++) { e = e.parentElement; const r = e.getBoundingClientRect(); out.push([Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]); }
  return out;
}));
meta.kitModal = await box(p.getByRole('dialog').first()).catch(() => null);
await p.mouse.move(40, 880); await shot('apps-kit');
console.log(JSON.stringify(meta));
await b.close();
