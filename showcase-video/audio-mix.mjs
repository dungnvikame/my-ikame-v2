/**
 * Builds the soundtrack and muxes it into the rendered video.
 *   node audio-mix.mjs            -> out/music.wav, out/soundtrack.m4a, out/my-ikame-showcase-sound.mp4
 *   node audio-mix.mjs --web ../prototype-v2/public/showcase/my-ikame-showcase.mp4   (also re-muxes the web file in place)
 *
 * Music: synthesised here (no samples, no licences) — an upbeat 112 BPM bed: four-on-the-floor pulse, claps,
 * bouncing chord stabs, bass, arpeggio and a small bell hook, with a build-up that drops when the logo lands and a plain fade-out.
 * Voice: optional. If out/vo/ holds one recording per narration.json line (<id>.mp3|wav|m4a, see
 * docs/showcase-voiceover-script.md) they are placed on the timeline and the music ducks under them;
 * with no recordings the result is music only.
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

/* ------------------------------ Narration (optional) ------------------------------ */
const all = JSON.parse(fs.readFileSync(path.join(dir, 'narration.json'), 'utf8'));
const TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';
const lines = [];
for (const l of all) {
  const src = ['.mp3', '.wav', '.m4a'].map((e) => path.join(vo, l.id + e)).find((f) => fs.existsSync(f));
  if (!src) continue;
  l.wav = path.join(vo, 'trimmed-' + l.id + '.wav');
  run('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-af', TRIM, '-ar', String(SR), '-ac', '1', l.wav]);
  l.dur = probe(l.wav);
  l.tempo = Math.min(1.15, Math.max(1, l.dur / (l.end - l.at)));   // speed up only when a line overruns its slot
  const over = l.at + l.dur / l.tempo - l.end;
  console.log(`${l.id.padEnd(12)} ${l.dur.toFixed(2)}s  slot ${(l.end - l.at).toFixed(2)}s  tempo ${l.tempo.toFixed(2)}${over > 0.05 ? `  !! overruns by ${over.toFixed(2)}s` : ''}`);
  lines.push(l);
}
console.log(lines.length ? `voice: ${lines.length}/${all.length} lines` : 'voice: none found in out/vo -> music only');

/* ------------------------------ Music ------------------------------ */
const N = Math.ceil(DURATION * SR);
const L = new Float32Array(N), R = new Float32Array(N);
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const BEAT = 60 / 112, BAR = BEAT * 4, E8 = BEAT / 2;
// Video landmarks (seconds): build-up starts, logo lands (the drop), dark theme, Noel theme, closing logo
const SEC = { build: 3.6, drop: 6.1, dark: 73.75, noel: 78.05, outro: 82.65 };
// I – V – vi – IV in D major: chord tones (MIDI) and bass roots
const CHORDS = [[62, 66, 69, 74], [61, 64, 69, 73], [59, 62, 66, 71], [55, 59, 62, 67]];
const ROOTS = [38, 45, 47, 43];
const HOOK = [[0, 81], [1.5, 78], [2.5, 76], [3, 78], [4, 81], [5.5, 83], [6.5, 81], [7, 78]];   // [beat, note] over two bars

const pan2 = (g, pan) => [g * Math.cos((pan + 1) * Math.PI / 4), g * Math.sin((pan + 1) * Math.PI / 4)];
/** One enveloped tone. shape: pad | pluck | stab | bass | bell */
function tone(t, f, dur, gain, pan, shape) {
  const a = Math.max(0, Math.floor(t * SR)), b = Math.min(N, Math.floor((t + dur) * SR)); if (b <= a) return;
  const [gl, gr] = pan2(gain, pan), w = 2 * Math.PI * f;
  for (let i = a; i < b; i++) {
    const x = (i - a) / SR; let env, s;
    if (shape === 'pad') {
      env = Math.min(1, x / 0.5) * Math.min(1, (dur - x) / 0.7);
      s = Math.sin(w * x) + 0.5 * Math.sin(w * 1.004 * x + 1) + 0.2 * Math.sin(2 * w * x);
    } else if (shape === 'stab') {        // short bright chord hit
      env = Math.min(1, x / 0.004) * Math.exp(-x / 0.07);
      s = Math.sin(w * x) + 0.45 * Math.sin(2 * w * x) + 0.22 * Math.sin(3 * w * x) + 0.1 * Math.sin(4 * w * x);
    } else if (shape === 'bass') {
      env = Math.min(1, x / 0.006) * Math.exp(-x / 0.16);
      s = Math.sin(w * x) + 0.4 * Math.sin(2 * w * x) + 0.15 * Math.sin(3 * w * x);
    } else if (shape === 'bell') {
      env = Math.min(1, x / 0.003) * Math.exp(-x / 0.42);
      s = Math.sin(w * x) + 0.4 * Math.sin(2.76 * w * x) * Math.exp(-x / 0.12) + 0.2 * Math.sin(2 * w * x);
    } else {                              // pluck
      env = Math.min(1, x / 0.005) * Math.exp(-x / 0.17);
      s = Math.sin(w * x) + 0.35 * Math.sin(2 * w * x) * Math.exp(-x / 0.07) + 0.12 * Math.sin(3 * w * x) * Math.exp(-x / 0.04);
    }
    L[i] += s * env * gl; R[i] += s * env * gr;
  }
}
/** Kick: sine sweeping down. */
function kick(t, gain) {
  const a = Math.floor(t * SR), b = Math.min(N, a + Math.floor(0.3 * SR)); let ph = 0;
  for (let i = a; i < b; i++) {
    const x = (i - a) / SR; ph += 2 * Math.PI * (48 + 80 * Math.exp(-x / 0.03)) / SR;
    const s = Math.sin(ph) * Math.exp(-x / 0.1) * gain; L[i] += s; R[i] += s;
  }
}
let seed = 1234567; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
/** Noise burst. hp: 1 = bright (differentiated), 0 = fuller. Used for hats, claps, the riser and the crash. */
function noise(t, dur, decay, gain, hp = 1, rise = false) {
  const a = Math.max(0, Math.floor(t * SR)), b = Math.min(N, Math.floor((t + dur) * SR)); let prev = 0, lp = 0;
  for (let i = a; i < b; i++) {
    const x = (i - a) / SR, n = rnd(); lp += 0.35 * (n - lp);
    const env = rise ? Math.pow(x / dur, 2.2) : Math.exp(-x / decay);
    const s = (hp * (n - prev) + (1 - hp) * lp) * env * gain; prev = n;
    L[i] += s * (0.85 + 0.15 * Math.sin(i * 0.0003)); R[i] += s * (0.85 - 0.15 * Math.sin(i * 0.0003));
  }
}
const clap = (t, g) => { noise(t, 0.16, 0.045, g, 0.55); noise(t + 0.012, 0.12, 0.03, g * 0.7, 0.55); };

// 1) Opening (0 -> build): a ticking note and a held chord — "one more tab"
[57, 62, 66].forEach((n, k) => tone(0, midi(n), SEC.build + 0.8, 0.035, (k - 1) * 0.5, 'pad'));
for (let t = 0.12, i = 0; t < SEC.build; t += E8, i++) tone(t, midi(i % 4 === 3 ? 81 : 78), 0.5, 0.03 + i * 0.0015, i % 2 ? 0.4 : -0.4, 'pluck');
// 2) Build-up (build -> drop): rising arpeggio, faster ticks, a noise riser
for (let t = SEC.build, i = 0; t < SEC.drop - 0.02; t += E8 / 2, i++) tone(t, midi([62, 66, 69, 74, 78, 81, 86, 90][Math.min(7, i >> 1)]), 0.4, 0.028 + i * 0.002, i % 2 ? 0.6 : -0.6, 'pluck');
[55, 59, 62, 67].forEach((n, k) => tone(SEC.build - 0.2, midi(n), SEC.drop - SEC.build + 0.3, 0.04, (k - 1.5) * 0.4, 'pad'));
noise(SEC.build, SEC.drop - SEC.build, 1, 0.07, 1, true);
for (let t = SEC.drop - BEAT; t < SEC.drop - 0.01; t += BEAT / 4) clap(t, 0.035);   // little fill into the drop
// 3) The drop and the main groove
noise(SEC.drop, 1.6, 0.45, 0.09, 1);   // crash
const END = DURATION;                  // the groove runs to the end and simply fades out
for (let bar = 0, t = SEC.drop; t < END; bar++, t += BAR) {
  const c = bar % 4, ch = CHORDS[c];
  const calm = t + BAR / 2 >= SEC.dark && t + BAR / 2 < SEC.noel, noel = t + BAR / 2 >= SEC.noel && t + BAR / 2 < SEC.outro;
  ch.forEach((n, k) => tone(t - 0.15, midi(n), BAR + 0.6, 0.026, (k - 1.5) * 0.45, 'pad'));
  for (let i = 0; i < 8; i++) {
    const tt = t + i * E8; if (tt >= END) break;
    // bass: root on the beat, octave on the off-beat
    tone(tt, midi(ROOTS[c] + (i % 2 ? 12 : 0)), E8 * 0.95, calm ? 0.06 : 0.12, 0, 'bass');
    // bouncing chord stabs on the off-beats
    if (i % 2 === 1 && !calm) ch.forEach((n, k) => tone(tt, midi(n + 12), 0.3, 0.03, (k - 1.5) * 0.5, 'stab'));
    // arpeggio
    tone(tt, midi(ch[[0, 2, 1, 3, 2, 3, 1, 2][i]] + 12), 0.6, calm ? 0.04 : 0.03, i % 2 ? 0.6 : -0.6, 'pluck');
    if (!calm) { if (i % 2 === 0) kick(tt, 0.2); else noise(tt, 0.05, 0.012, 0.022, 1); }
    if (!calm && (i === 2 || i === 6)) clap(tt, 0.06);
    if (noel && i % 2 === 0) tone(tt, midi(ch[(i / 2) % 4] + 24), 1.2, 0.03, i % 4 ? 0.35 : -0.35, 'bell');
  }
  // bell hook over every other pair of bars, once the app is on screen
  if (!calm && t > 7.5 && bar % 4 < 2) HOOK.filter(([b]) => (bar % 2 === 0 ? b < 4 : b >= 4)).forEach(([b, n]) => tone(t + (b % 4) * BEAT, midi(n), 0.9, 0.026, 0.2, 'bell'));
  if (bar % 8 === 7 && !calm) for (let q = 0; q < 4; q++) clap(t + BAR - BEAT + q * BEAT / 4, 0.03 + q * 0.008);   // fill every 8 bars
}
// Soft saturation, fades, peak normalisation to -3 dBFS
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR, f = Math.min(1, t / 0.25) * Math.min(1, (DURATION - t) / 3.2);
  L[i] = Math.tanh(L[i] * 1.6) * f; R[i] = Math.tanh(R[i] * 1.6) * f; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const g = 0.708 / peak, pcm = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) { pcm.writeInt16LE(Math.round(L[i] * g * 32767), i * 4); pcm.writeInt16LE(Math.round(R[i] * g * 32767), i * 4 + 2); }
const hdr = Buffer.alloc(44);
hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVEfmt ', 8); hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20);
hdr.writeUInt16LE(2, 22); hdr.writeUInt32LE(SR, 24); hdr.writeUInt32LE(SR * 4, 28); hdr.writeUInt16LE(4, 32); hdr.writeUInt16LE(16, 34);
hdr.write('data', 36); hdr.writeUInt32LE(pcm.length, 40);
const MUSIC = path.join(out, 'music.wav'); fs.writeFileSync(MUSIC, Buffer.concat([hdr, pcm]));

/* ------------------------------ Mix ------------------------------ */
const inputs = ['-i', MUSIC]; const fc = [];
if (lines.length) {
  // Voice bus on the timeline; the music ducks under it (side-chain); then limit and loudness-normalise.
  lines.forEach((l, i) => { inputs.push('-i', l.wav); fc.push(`[${i + 1}:a]atempo=${l.tempo.toFixed(4)},adelay=${Math.round(l.at * 1000)}:all=1[v${i}]`); });
  fc.push(`${lines.map((_, i) => `[v${i}]`).join('')}amix=inputs=${lines.length}:normalize=0:dropout_transition=0,highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=8:release=160:makeup=3,volume=5dB,apad=whole_dur=${DURATION},asplit=2[voice][key]`);
  fc.push(`[0:a]volume=-8dB[m0];[m0][key]sidechaincompress=threshold=0.015:ratio=9:attack=25:release=500[music]`);
  fc.push(`[voice]pan=stereo|c0=c0|c1=c0[vs];[vs][music]amix=inputs=2:normalize=0,alimiter=limit=0.9,loudnorm=I=-16:TP=-1.5:LRA=11[mix]`);
} else {
  // Music only: one static gain to about -21 LUFS (a quiet bed), so the quiet opening and the build-up keep their contrast.
  const m = /"input_i"\s*:\s*"(-?[\d.]+)"/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', MUSIC, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr);
  const gain = m ? -21 - Number(m[1]) : -4;
  console.log(`music loudness ${m ? m[1] : '?'} LUFS -> gain ${gain.toFixed(1)} dB`);
  fc.push(`[0:a]volume=${gain.toFixed(2)}dB,alimiter=limit=0.89[mix]`);
}
const TRACK = path.join(out, 'soundtrack.m4a');
run('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', fc.join(';'), '-map', '[mix]', '-t', String(DURATION), '-ar', String(SR), '-c:a', 'aac', '-b:a', '192k', TRACK]);

const mux = (video, target) => run('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-i', TRACK, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', target]);
mux(VIDEO, path.join(out, 'my-ikame-showcase-sound.mp4'));
if (webTarget) { const tmp = webTarget + '.tmp.mp4'; mux(webTarget, tmp); fs.copyFileSync(tmp, webTarget); fs.unlinkSync(tmp); console.log('web file re-muxed ->', webTarget); }
console.log('done ->', path.join(out, 'my-ikame-showcase-sound.mp4'));
