/**
 * Builds the soundtrack and muxes it into the rendered video.
 *   1. put one recording per narration.json line in out/vo/<id>.mp3|wav|m4a (script: docs/showcase-voiceover-script.md)
 *   2. node audio-mix.mjs            -> out/music.wav, out/soundtrack.m4a, out/my-ikame-showcase-sound.mp4
 *      node audio-mix.mjs --web ../prototype-v2/public/showcase/my-ikame-showcase.mp4   (also re-muxes the web file in place)
 * Each narration line is trimmed, sped up only if it would overrun its slot (max 1.15x), and placed at `at` seconds.
 * The music is synthesised here (no samples, no licences): pad + plucked arpeggio + soft bass and pulse.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const out = path.join(dir, 'out'), vo = path.join(out, 'vo');
const args = process.argv.slice(2);
const webTarget = args.includes('--web') ? path.resolve(args[args.indexOf('--web') + 1]) : null;
const run = (cmd, a) => { const r = spawnSync(cmd, a, { encoding: 'utf8' }); if (r.status !== 0) throw new Error(`${cmd} failed:\n${r.stderr}`); return r.stdout; };
const probe = (f) => Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).trim());

const VIDEO = path.join(out, 'my-ikame-showcase.mp4');
const DURATION = probe(VIDEO);
const SR = 48000;

/* ------------------------------ Narration ------------------------------ */
const lines = JSON.parse(fs.readFileSync(path.join(dir, 'narration.json'), 'utf8'));
const TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';
for (const l of lines) {
  // The recording for a line may be mp3, wav or m4a (see docs/showcase-voiceover-script.md).
  const src = ['.mp3', '.wav', '.m4a'].map((e) => path.join(vo, l.id + e)).find((f) => fs.existsSync(f));
  if (!src) throw new Error(`no recording for ${l.id} in ${vo}`);
  l.wav = path.join(vo, 'trimmed-' + l.id + '.wav');
  run('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-af', TRIM, '-ar', String(SR), '-ac', '1', l.wav]);
  l.dur = probe(l.wav);
  l.tempo = Math.min(1.15, Math.max(1, l.dur / (l.end - l.at)));
  const over = l.at + l.dur / l.tempo - l.end;
  console.log(`${l.id.padEnd(12)} ${l.dur.toFixed(2)}s  slot ${(l.end - l.at).toFixed(2)}s  tempo ${l.tempo.toFixed(2)}${over > 0.05 ? `  !! overruns by ${over.toFixed(2)}s` : ''}`);
}

/* ------------------------------ Music ------------------------------ */
const N = Math.ceil(DURATION * SR);
const L = new Float32Array(N), R = new Float32Array(N);
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const BEAT = 0.625, BAR = BEAT * 4;          // 96 BPM
const T0 = 8.0;                              // first downbeat of the loop = the app appears
// I – V – vi – IV in C; chord tones as MIDI notes (mid register)
const CHORDS = [[60, 64, 67, 71], [59, 62, 67, 74], [57, 60, 64, 67], [53, 57, 60, 64]];
const ROOTS = [36, 43, 45, 41];
const SEC = { build: 3.6, dark: 73.75, noel: 78.05, outro: 82.65 };

/** Adds one enveloped tone. shape: 'pad' (slow attack/release), 'pluck' (exp decay), 'bell'. */
function tone(t, f, dur, gain, pan, shape) {
  const a = Math.max(0, Math.floor(t * SR)), b = Math.min(N, Math.floor((t + dur) * SR));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4), gr = gain * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = a; i < b; i++) {
    const x = (i - a) / SR; let env, s;
    if (shape === 'pad') {
      env = Math.min(1, x / 0.7) * Math.min(1, (dur - x) / 0.9);
      s = Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * f * 1.004 * x + 1) + 0.18 * Math.sin(2 * Math.PI * 2 * f * x);
    } else if (shape === 'bell') {
      env = Math.min(1, x / 0.004) * Math.exp(-x / 0.55);
      s = Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(2 * Math.PI * 2.76 * f * x) * Math.exp(-x / 0.15);
    } else {
      env = Math.min(1, x / 0.006) * Math.exp(-x / 0.22);
      s = Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(2 * Math.PI * 2 * f * x) * Math.exp(-x / 0.08);
    }
    L[i] += s * env * gl; R[i] += s * env * gr;
  }
}
/** Soft low pulse (a felt kick): sine sweeping 105 -> 46 Hz. */
function pulse(t, gain) {
  const a = Math.floor(t * SR), b = Math.min(N, a + Math.floor(0.26 * SR)); let ph = 0;
  for (let i = a; i < b; i++) {
    const x = (i - a) / SR; ph += 2 * Math.PI * (46 + 59 * Math.exp(-x / 0.035)) / SR;
    const s = Math.sin(ph) * Math.exp(-x / 0.09) * gain; L[i] += s; R[i] += s;
  }
}
/** Very quiet high tick (differentiated noise). */
let seed = 1234567; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
function tick(t, gain) {
  const a = Math.floor(t * SR), b = Math.min(N, a + Math.floor(0.035 * SR)); let prev = 0;
  for (let i = a; i < b; i++) { const n = rnd(), s = (n - prev) * Math.exp(-(i - a) / SR / 0.009) * gain; prev = n; L[i] += s * 0.8; R[i] += s; }
}

// Opening: one suspended chord under the "too many tabs" scene, then two bars lifting into the loop.
[57, 60, 64].forEach((n, k) => tone(0, midi(n), SEC.build + 1.2, 0.05, (k - 1) * 0.5, 'pad'));
[[SEC.build, T0 - 2.2, [53, 57, 60, 64]], [T0 - 2.2, T0, [55, 59, 62, 67]]].forEach(([a, b, ch], j) => {
  ch.forEach((n, k) => tone(a - 0.3, midi(n), b - a + 0.9, 0.055, (k - 1.5) * 0.4, 'pad'));
  for (let t = a, i = 0; t < b - 0.01; t += BEAT / 2, i++) tone(t, midi(ch[[0, 2, 1, 3][i % 4]] + 12), 0.9, 0.035 + 0.01 * j + 0.004 * i, i % 2 ? 0.5 : -0.5, 'pluck');
});
// Main loop
const ARP = [0, 2, 1, 3, 2, 1, 3, 2];
for (let bar = 0, t = T0; t < DURATION - 1.2; bar++, t += BAR) {
  const final = t >= DURATION - 5.2;                  // last bars hold the home chord
  const c = final ? 0 : bar % 4, ch = CHORDS[c];
  const quiet = t >= SEC.dark - 0.1 && t < SEC.noel - 0.1, noel = t >= SEC.noel - 0.1 && t < SEC.outro - 0.1;
  ch.forEach((n, k) => tone(t - 0.25, midi(n), BAR + 1.0, 0.05, (k - 1.5) * 0.45, 'pad'));
  tone(t, midi(ROOTS[c]), BAR * 0.98, quiet ? 0.07 : 0.11, 0, 'pad');
  for (let i = 0; i < 8; i++) {
    const tt = t + i * BEAT / 2; if (tt > DURATION - 2.2) break;
    if (quiet && i % 2) continue;                     // sparser in the dark scene
    tone(tt, midi(ch[ARP[i]] + 12), 1.0, 0.05, i % 2 ? 0.55 : -0.55, 'pluck');
    tone(tt + BEAT * 0.75, midi(ch[ARP[i]] + 12), 0.8, 0.016, i % 2 ? -0.7 : 0.7, 'pluck');   // echo
    if (noel && i % 2 === 0) tone(tt, midi(ch[ARP[(i + 1) % 8]] + 24), 1.4, 0.022, i % 4 ? 0.3 : -0.3, 'bell');
  }
  if (!quiet && !final) { pulse(t, 0.16); pulse(t + BEAT * 2, 0.13); for (let i = 1; i < 8; i += 2) tick(t + i * BEAT / 2, 0.02); }
}
// Fades and peak normalisation to -6 dBFS
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR, f = Math.min(1, t / 0.4) * Math.min(1, (DURATION - t) / 1.6);
  L[i] *= f; R[i] *= f; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const g = 0.5 / peak, pcm = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) { pcm.writeInt16LE(Math.round(L[i] * g * 32767), i * 4); pcm.writeInt16LE(Math.round(R[i] * g * 32767), i * 4 + 2); }
const hdr = Buffer.alloc(44);
hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVEfmt ', 8); hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20);
hdr.writeUInt16LE(2, 22); hdr.writeUInt32LE(SR, 24); hdr.writeUInt32LE(SR * 4, 28); hdr.writeUInt16LE(4, 32); hdr.writeUInt16LE(16, 34);
hdr.write('data', 36); hdr.writeUInt32LE(pcm.length, 40);
const MUSIC = path.join(out, 'music.wav'); fs.writeFileSync(MUSIC, Buffer.concat([hdr, pcm]));

/* ------------------------------ Mix ------------------------------ */
// Voice bus: lines placed on the timeline. Music ducks under the voice (side-chain), then both are limited and loudness-normalised.
const inputs = ['-i', MUSIC]; const fc = [];
lines.forEach((l, i) => {
  inputs.push('-i', l.wav);
  fc.push(`[${i + 1}:a]atempo=${l.tempo.toFixed(4)},adelay=${Math.round(l.at * 1000)}:all=1[v${i}]`);
});
fc.push(`${lines.map((_, i) => `[v${i}]`).join('')}amix=inputs=${lines.length}:normalize=0:dropout_transition=0,highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=8:release=160:makeup=3,volume=5dB,apad=whole_dur=${DURATION},asplit=2[voice][key]`);
fc.push(`[0:a]volume=-2dB[m0];[m0][key]sidechaincompress=threshold=0.015:ratio=9:attack=25:release=500[music]`);
fc.push(`[voice]pan=stereo|c0=c0|c1=c0[vs];[vs][music]amix=inputs=2:normalize=0,alimiter=limit=0.9,loudnorm=I=-16:TP=-1.5:LRA=11[mix]`);
const TRACK = path.join(out, 'soundtrack.m4a');
run('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', fc.join(';'), '-map', '[mix]', '-t', String(DURATION), '-ar', String(SR), '-c:a', 'aac', '-b:a', '192k', TRACK]);

const mux = (video, target) => run('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-i', TRACK, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', target]);
mux(VIDEO, path.join(out, 'my-ikame-showcase-sound.mp4'));
if (webTarget) { const tmp = webTarget + '.tmp.mp4'; mux(webTarget, tmp); fs.copyFileSync(tmp, webTarget); fs.unlinkSync(tmp); console.log('web file re-muxed ->', webTarget); }
console.log('done ->', path.join(out, 'my-ikame-showcase-sound.mp4'));
