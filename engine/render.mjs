#!/usr/bin/env node
// Usage:
//   node render.mjs episodes/<name>                 full render -> out/<name>.mp4
//   node render.mjs episodes/<name> --stills        contact sheet of 1 frame per second (fast check)
//   node render.mjs episodes/<name> --at 3.2,10     single frames at given seconds
//   node render.mjs episodes/<name> --from 10 --to 20   render a time range only
//   options: --tts auto|eleven|espeak   --workers 2   --quality 0.92   --fast (no ambient occlusion, for previews)
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { synthesize } from './lib/tts.mjs';
import { mix } from './lib/sfx.mjs';
import { buildTimeline, resolveSfx } from './lib/timeline.mjs';

// Node's built-in fetch ignores HTTPS_PROXY unless NODE_USE_ENV_PROXY=1 (Node >= 22.21): re-exec once with it.
if (process.env.HTTPS_PROXY && !process.env.NODE_USE_ENV_PROXY) {
  const { spawnSync } = await import('node:child_process');
  const r = spawnSync(process.execPath, process.argv.slice(1), { stdio: 'inherit', env: { ...process.env, NODE_USE_ENV_PROXY: '1' } });
  process.exit(r.status ?? 1);
}
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const epDir = path.resolve(args[0] || '');
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : d; };
if (!fs.existsSync(path.join(epDir, 'episode.js'))) { console.error('episode.js not found in', epDir); process.exit(1); }

const name = path.basename(epDir);
const OUT = path.join(ROOT, 'out');
const WORK = path.join(OUT, name);
const CACHE = path.join(ROOT, '.cache');
fs.mkdirSync(WORK, { recursive: true });

const brand = JSON.parse(fs.readFileSync(path.join(ROOT, 'config', 'brand.json'), 'utf8'));
const ep = await import(pathToFileURL(path.join(epDir, 'episode.js')).href + '?' + Date.now());
const script = ep.script;

// ---------- 1. voice ----------
console.log('1/4 voice-over');
const voice = await synthesize(script, brand.voice, { cacheDir: path.join(CACHE, 'tts'), outWav: path.join(WORK, 'voice.wav'), engine: opt('tts', brand.voice.engine || 'auto') });
if (voice.engine !== 'eleven') console.warn('  ! using espeak fallback voice (ElevenLabs not reachable / key invalid). Timing preview only.');

// ---------- 2. timeline ----------
const endcard = ep.endcard ? { ...brand.endcard, ...ep.endcard } : null;
const TL = buildTimeline({ script, segments: voice.segments, endcard, tail: ep.tail ?? 2.0 });
// channel rule: every video runs at least 60 s (story incl. end card), unless explicitly allowed
const MIN_DUR = ep.minDuration ?? 60;
if (TL.duration < MIN_DUR && !opt('allow-short', false)) {
  console.error(`✗ video is ${TL.duration.toFixed(1)} s – the channel minimum is ${MIN_DUR} s. Lengthen the script (another escalation loop / more beats) or pass --allow-short for tests.`);
  process.exit(2);
}

TL.brand = brand;
TL.fast = !!opt('fast', false);
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(TL, null, 1));
console.log(`2/4 timeline: ${TL.duration.toFixed(1)} s, ${TL.shots.length} shots (avg ${(TL.duration / TL.shots.length).toFixed(2)} s), ${TL.chunks.length} subtitle cards`);

// ---------- 3. frames ----------
const server = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u.startsWith('/episode/') ? path.join(epDir, u.slice(9)) : path.join(ROOT, u);
  fs.readFile(f, (e, d) => {
    if (e) { s.writeHead(404); return s.end(); }
    const ext = path.extname(f);
    s.writeHead(200, { 'content-type': { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' }[ext] || 'application/octet-stream' });
    s.end(d);
  });
});
await new Promise((r) => server.listen(0, r));
const PORT = server.address().port;

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-sandbox'] });

async function newPage() {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (!/GPU stall|GL Driver/.test(t)) console.log('page:', t); } });
  await p.goto(`http://localhost:${PORT}/web/index.html`);
  await p.waitForFunction('window.ready === true');
  await p.evaluate(([e, tl]) => window.setup(e, tl), ['/episode/episode.js', TL]);
  return p;
}

const q = parseFloat(opt('quality', 0.92));
const fps = 30;
const toBuf = (d) => Buffer.from(d.slice(d.indexOf(',') + 1), 'base64');

if (opt('stills') || opt('at')) {
  const p = await newPage();
  const times = opt('at') ? String(opt('at')).split(',').map(Number) : Array.from({ length: Math.ceil(TL.duration) }, (_, i) => i + 0.5);
  const dir = path.join(WORK, 'stills');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const t of times) {
    const d = await p.evaluate(([t, q]) => window.renderAt(t, q), [Math.min(t, TL.duration - 0.01), q]);
    fs.writeFileSync(path.join(dir, `t${t.toFixed(2).padStart(6, '0')}.jpg`), toBuf(d));
  }
  if (times.length > 1) {
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-pattern_type', 'glob', '-i', path.join(dir, '*.jpg'), '-vf', 'scale=270:480,tile=6x2', path.join(dir, 'sheet_%02d.jpg')]);
  }
  console.log('stills ->', dir);
  await browser.close();
  server.close();
  process.exit(0);
}

const from = parseFloat(opt('from', 0)), to = Math.min(TL.duration, parseFloat(opt('to', TL.duration)));
const nFrames = Math.round((to - from) * fps);
const workers = parseInt(opt('workers', 2));
console.log(`3/4 rendering ${nFrames} frames with ${workers} workers`);
const frameDir = path.join(WORK, 'frames');
fs.rmSync(frameDir, { recursive: true, force: true });
fs.mkdirSync(frameDir, { recursive: true });
const t0 = Date.now();
let done = 0;
await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const p = await newPage();
  for (let i = w; i < nFrames; i += workers) {
    const T = from + i / fps;
    const d = await p.evaluate(([t, q]) => window.renderAt(t, q), [T, q]);
    fs.writeFileSync(path.join(frameDir, `f${String(i).padStart(5, '0')}.jpg`), toBuf(d));
    done++;
    if (done % 30 === 0) {
      const el = (Date.now() - t0) / 1000;
      process.stdout.write(`  ${done}/${nFrames}  ${(el / done).toFixed(2)} s/frame  eta ${((nFrames - done) * el / done / 60).toFixed(1)} min   \r`);
    }
  }
  await p.close();
}));
console.log(`\n  frames done in ${((Date.now() - t0) / 60000).toFixed(1)} min`);
await browser.close();
server.close();

// ---------- 4. audio mix + encode ----------
console.log('4/4 audio mix + encode');
const events = resolveSfx(ep.sfx, voice.segments);
const audio = await mix({ voiceWav: voice.wav, events, duration: TL.duration, outWav: path.join(WORK, 'mix.wav'), cacheDir: path.join(CACHE, 'sfx'), prompts: ep.sfxPrompts || {}, useEleven: voice.engine === 'eleven' && opt('eleven-sfx', false) });
const outFile = path.join(OUT, `${name}${from > 0 || to < TL.duration ? `_${from}-${to}` : ''}.mp4`);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(fps), '-i', path.join(frameDir, 'f%05d.jpg'), '-ss', String(from), '-t', String(to - from), '-i', audio,
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
  '-c:a', 'aac', '-b:a', '192k', '-shortest', outFile], { stdio: 'inherit' });
console.log('done ->', outFile);
