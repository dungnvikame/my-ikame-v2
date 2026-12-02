// Recaptures the Home states (greeting follows the real clock, so run it in the morning to match the story).
// Dev server must run on :5175. Usage: node capture-home.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
const U = 'http://localhost:5175';
const PROMPT = 'Xin nghỉ phép thứ 6 tuần này';
const shot = (n) => p.screenshot({ path: `assets/${n}.png` });
const go = async (r, w = 1000) => {
  await p.goto(U + r, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(w);
  if (await p.locator('vite-error-overlay').count()) throw new Error('Vite error overlay on ' + r);
};
await go('/home'); await shot('home');
await p.keyboard.press('/'); await p.waitForTimeout(600); await shot('cmd-open');
await p.keyboard.type(PROMPT); await p.waitForTimeout(500); await shot('cmd-typed');
// Text start x and width of the typed prompt: video.html needs them for the typing reveal (TYPE_X / TYPE_W).
console.log(JSON.stringify(await p.evaluate(() => {
  const e = document.activeElement, cs = getComputedStyle(e), r = e.getBoundingClientRect();
  const c = document.createElement('canvas').getContext('2d'); c.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  return { tag: e.tagName, box: [r.x, r.y, r.width, r.height], textX: r.x + parseFloat(cs.paddingLeft), textW: c.measureText(e.value).width, chars: e.value.length };
})));
await go('/home');
await p.getByText('Chấm công ngay').first().click(); await p.waitForTimeout(900); await shot('checkin');
console.log(await p.locator('.home-hero').first().innerText().catch(() => ''));
await b.close();
