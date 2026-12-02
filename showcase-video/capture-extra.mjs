// Captures the extra app states used by the switcher / Apps Hub / theme scenes (source: the deployed product, override with SHOWCASE_URL).
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
await p.clock.setFixedTime(new Date('2026-11-27T08:12:00'));
const U = process.env.SHOWCASE_URL || 'https://my-ikame-v2.vercel.app';
const shot = (n, o = {}) => p.screenshot({ path: `assets/${n}.png`, ...o });
const go = async (r, w = 1000) => {
  await p.goto(U + r, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(w);
  if (await p.locator('vite-error-overlay').count()) throw new Error('Vite error overlay on ' + r);
};
const box = async (loc) => { const r = await loc.boundingBox(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; };
const meta = {};
const setTheme = (t, noel) => p.evaluate(([t, noel]) => { localStorage.setItem('my-ikame-ds-theme', t); localStorage.setItem('my-ikame-ds-noel', String(noel)); }, [t, noel]);
await go('/home'); await setTheme('light', false);
// app switcher pills + launcher
await go('/iwiki', 1200);
for (const n of ['My iKame', 'iCheck', 'iGoal', 'iCom', 'iWiki']) meta['pill ' + n] = await box(p.locator('.g-suite-nav').getByText(n, { exact: true }).first());
meta.launcherBtn = await box(p.getByLabel('Mở tất cả ứng dụng iKame'));
await p.getByLabel('Mở tất cả ứng dụng iKame').click(); await p.waitForTimeout(600); await shot('launcher');
meta.explore = await box(p.getByText('Khám phá Kho ứng dụng').first());
// Apps Hub: viewport shot + full-page shot (floating assistant button hidden so it is not baked into the scroll)
await go('/apps', 1500); await shot('apps');
meta.appsH = await p.evaluate(() => document.scrollingElement.scrollHeight);
meta.sections = await p.evaluate(() => [...document.querySelectorAll('h1,h2')].map(h => [h.textContent.trim().slice(0, 40), Math.round(h.getBoundingClientRect().top + scrollY)]));
await p.evaluate(() => window.scrollTo(0, 99999)); await p.waitForTimeout(800); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(400);
await p.addStyleTag({ content: '[aria-label^="Mở Trợ lý AI"]{display:none!important}' });
await shot('apps-full', { fullPage: true });
// theme menu: light -> dark -> noel
await go('/home');
meta.themeBtn = await box(p.getByLabel('Tuỳ chỉnh giao diện'));
await p.getByLabel('Tuỳ chỉnh giao diện').click(); await p.waitForTimeout(500); await shot('theme-menu');
meta.optDark = await box(p.getByRole('button', { name: /Tối/ }).first());
meta.optNoel = await box(p.getByRole('button', { name: /Noel/ }).first());
await p.getByRole('button', { name: /Tối/ }).first().click(); await p.waitForTimeout(700); await shot('dark-menu');
await p.getByRole('button', { name: /Noel/ }).first().click(); await p.waitForTimeout(2200); await shot('noel-menu');
await p.keyboard.press('Escape'); await p.mouse.click(700, 600); await p.waitForTimeout(1500); await shot('noel-home');
await setTheme('light', false);
console.log(JSON.stringify(meta));
await b.close();
