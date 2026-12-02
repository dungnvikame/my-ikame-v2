// Captures the calendar / room finder states and the core app pages used by the app-switcher scene.
// Source: the deployed product (override with SHOWCASE_URL). Usage: node capture-core.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
await p.clock.setFixedTime(new Date('2026-11-27T08:12:00'));
const U = process.env.SHOWCASE_URL || 'https://my-ikame-v2.vercel.app';
const shot = (n) => p.screenshot({ path: `assets/${n}.png` });
const go = async (r, w = 1200) => { await p.goto(U + r, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(w); };
const box = async (loc) => { const r = await loc.boundingBox(); return r && [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; };
const meta = {};

await go('/calendar'); await shot('calendar');
await go('/calendar?action=book-room'); await shot('room-cards');
meta.matrixBtn = await box(p.getByText('Bảng giờ').first());
await p.getByText('Bảng giờ').first().click(); await p.waitForTimeout(500); await shot('room-matrix');
for (const [n, r] of [['icheck', '/icheck'], ['igoal', '/igoal/my-eks'], ['iwiki', '/iwiki'], ['feed', '/icom/feed']]) { await go(r, 1500); await shot(n); }
console.log(JSON.stringify(meta));
await b.close();
