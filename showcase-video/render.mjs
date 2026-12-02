/**
 * Renders video.html to MP4 frame-by-frame (deterministic, no dropped frames).
 *   node render.mjs                 -> out/my-ikame-showcase.mp4 (60 fps)
 *   node render.mjs --fps 30        -> lower frame rate
 *   node render.mjs --stills 5,12   -> only write PNG stills at those seconds (for review)
 * Needs: playwright-core (npm i), Microsoft Edge, ffmpeg on PATH.
 */
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const args = process.argv.slice(2);
const arg = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const fps = Number(arg('fps', 60));
const stills = arg('stills', '');
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const outDir = path.join(dir, 'out');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('PAGE ERROR:', e.message));
await page.goto(pathToFileURL(path.join(dir, 'video.html')).href + '?render=1');
await page.evaluate(() => window.ready);
const duration = await page.evaluate(() => window.DURATION);

if (stills) {
  for (const s of stills.split(',').map(Number)) {
    await page.evaluate(async (t) => { window.renderAt(t); await window.settle(); }, s);
    await page.screenshot({ path: path.join(outDir, `still-${String(s).replace('.', '_')}.jpg`), type: 'jpeg', quality: 80 });
  }
  await browser.close();
  process.exit(0);
}

const out = path.join(outDir, arg('name', 'my-ikame-showcase') + '.mp4');
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-r', String(fps), out],
  { stdio: ['pipe', 'inherit', 'inherit'] });

const total = Math.round(duration * fps);
const t0 = Date.now();
for (let f = 0; f < total; f++) {
  await page.evaluate(async (t) => { window.renderAt(t); await window.settle(); }, f / fps);
  const buf = await page.screenshot({ type: 'jpeg', quality: 97 });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (f % (fps * 5) === 0) console.log(`frame ${f}/${total}  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
await browser.close();
console.log('done ->', out);
