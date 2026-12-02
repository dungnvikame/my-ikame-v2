// Captures the "native products" carousel of the Apps Hub (iCheck, then iGoal) for the App Kit scene.
// Source: the deployed product (override with SHOWCASE_URL). Usage: node capture-native.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
await p.clock.setFixedTime(new Date('2026-11-27T08:12:00'));
const U = process.env.SHOWCASE_URL || 'https://my-ikame-v2.vercel.app';
await p.goto(U + '/apps', { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
await p.addStyleTag({ content: '[aria-label^="Mở Trợ lý AI"]{display:none!important} html{scroll-behavior:auto!important}' });
const SCROLL = 600;   // video.html scrolls the Apps Hub strips to this offset before showing these states
await p.evaluate((y) => scrollTo(0, y), SCROLL); await p.waitForTimeout(1200);
await p.screenshot({ path: 'assets/apps-native-1.png' });
const next = p.getByLabel('Ứng dụng Native tiếp theo');
const r = await next.boundingBox();
console.log(JSON.stringify({ next: [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)] }));
await next.click(); await p.mouse.move(40, 880); await p.waitForTimeout(1200);
await p.screenshot({ path: 'assets/apps-native-2.png' });
await b.close();
