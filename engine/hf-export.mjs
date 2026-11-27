#!/usr/bin/env node
// Export an episode as a HyperFrames project (HTML -> video, editable in the HyperFrames desktop app).
//
//   node hf-export.mjs episodes/<slug> [--out ../video/<slug>] [--tts auto|eleven|espeak] [--fast]
//
// Project layout (all local, no network at render time):
//   index.html            root composition 1080x1920: 3D canvas clip + caption clips + end card + audio clips
//   lib/engine/*.js       copy of engine/web/core (three.js scene renderer, driven by `hf-seek`)
//   lib/episode.js        copy of the episode
//   lib/timeline.js       shots / lines / words (ES module, no fetch)
//   lib/three/...         three.js build + used addons, lib/gsap.min.js
//   assets/audio/...      ElevenLabs voice + SFX (one <audio> clip per cue -> editable in Studio)
//   assets/fonts/...      Inter 800/900, Luckiest Guy
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { synthesize } from './lib/tts.mjs';
import { sfxFile } from './lib/sfx.mjs';
import { buildTimeline, resolveSfx } from './lib/timeline.mjs';

if (process.env.HTTPS_PROXY && !process.env.NODE_USE_ENV_PROXY) {
  const { spawnSync } = await import('node:child_process');
  const r = spawnSync(process.execPath, process.argv.slice(1), { stdio: 'inherit', env: { ...process.env, NODE_USE_ENV_PROXY: '1' } });
  process.exit(r.status ?? 1);
}

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : d; };
const epDir = path.resolve(args[0] || '');
const slug = path.basename(epDir);
const OUT = path.resolve(opt('out', path.join(ROOT, '..', 'video', slug)));
const CACHE = path.join(ROOT, '.cache');

const brand = JSON.parse(fs.readFileSync(path.join(ROOT, 'config', 'brand.json'), 'utf8'));
const ep = await import(pathToFileURL(path.join(epDir, 'episode.js')).href + '?' + Date.now());

// ---------- voice + timeline ----------
fs.mkdirSync(path.join(OUT, 'assets', 'audio', 'sfx'), { recursive: true });
const voice = await synthesize(ep.script, brand.voice, { cacheDir: path.join(CACHE, 'tts'), outWav: path.join(OUT, 'assets', 'audio', 'voice.wav'), engine: opt('tts', brand.voice.engine || 'auto') });
if (voice.engine !== 'eleven') console.warn('  ! espeak fallback voice – timing preview only');
const endcard = ep.endcard ? { ...brand.endcard, ...ep.endcard } : null;
const TL = buildTimeline({ script: ep.script, segments: voice.segments, endcard, tail: ep.tail ?? 2.0 });
// channel rule: every video runs at least 60 s (story incl. end card), unless explicitly allowed
const MIN_DUR = ep.minDuration ?? 60;
if (TL.duration < MIN_DUR && !opt('allow-short', false)) {
  console.error(`✗ video is ${TL.duration.toFixed(1)} s – the channel minimum is ${MIN_DUR} s. Lengthen the script (another escalation loop / more beats) or pass --allow-short for tests.`);
  process.exit(2);
}

TL.brand = brand;
TL.fast = !!opt('fast', false);
const D = TL.duration;

// ---------- copy runtime ----------
const cp = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.cpSync(from, to, { recursive: true }); };
const NM = path.join(ROOT, 'node_modules');
cp(path.join(NM, 'three', 'build', 'three.module.js'), path.join(OUT, 'lib/three/build/three.module.js'));
for (const d of ['postprocessing', 'shaders', 'geometries', 'math', 'utils']) cp(path.join(NM, 'three/examples/jsm', d), path.join(OUT, 'lib/three/examples/jsm', d));
// addons import the bare specifier 'three' too: point them at the copied build
for (const d of ['postprocessing', 'shaders', 'geometries', 'math', 'utils']) {
  for (const f of fs.readdirSync(path.join(OUT, 'lib/three/examples/jsm', d))) {
    const p = path.join(OUT, 'lib/three/examples/jsm', d, f);
    if (!p.endsWith('.js')) continue;
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/from ['"]three['"]/g, "from '../../../build/three.module.js'"));
  }
}
cp(path.join(NM, 'gsap/dist/gsap.min.js'), path.join(OUT, 'lib/gsap.min.js'));
cp(path.join(ROOT, 'web/core'), path.join(OUT, 'lib/engine'));
// engine modules import 'three' / 'three/addons/...' – rewrite to relative paths (no import map needed)
const rewrite = (file, depth) => {
  let s = fs.readFileSync(file, 'utf8');
  const up = '../'.repeat(depth);
  s = s.replace(/from 'three'/g, `from '${up}three/build/three.module.js'`).replace(/from 'three\/addons\//g, `from '${up}three/examples/jsm/`);
  fs.writeFileSync(file, s);
};
for (const f of fs.readdirSync(path.join(OUT, 'lib/engine'))) rewrite(path.join(OUT, 'lib/engine', f), 1);
cp(path.join(epDir, 'episode.js'), path.join(OUT, 'lib/episode.js'));
fs.writeFileSync(path.join(OUT, 'lib/timeline.js'), 'export default ' + JSON.stringify(TL) + ';\n');
const F = path.join(NM, '@fontsource');
cp(path.join(F, 'inter/files/inter-latin-800-normal.woff2'), path.join(OUT, 'assets/fonts/inter-800.woff2'));
cp(path.join(F, 'inter/files/inter-latin-900-normal.woff2'), path.join(OUT, 'assets/fonts/inter-900.woff2'));
cp(path.join(F, 'luckiest-guy/files/luckiest-guy-latin-400-normal.woff2'), path.join(OUT, 'assets/fonts/luckiest-guy.woff2'));

// ---------- sfx clips ----------
const cues = resolveSfx(ep.sfx, voice.segments);
const lanes = []; // lane end times, to keep overlapping cues on separate Studio lanes
const sfxClips = [];
for (const [i, c] of cues.entries()) {
  const src = await sfxFile(c.sound, path.join(CACHE, 'sfx'));
  const name = path.basename(src);
  fs.copyFileSync(src, path.join(OUT, 'assets/audio/sfx', name));
  const { execFileSync } = await import('node:child_process');
  const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]).toString());
  let lane = lanes.findIndex((end) => end <= c.time);
  if (lane < 0) { lane = lanes.length; lanes.push(0); }
  lanes[lane] = c.time + dur;
  sfxClips.push({ id: `sfx-${String(i + 1).padStart(2, '0')}-${c.sound}`, src: `assets/audio/sfx/${name}`, start: Math.max(0, c.time), dur, vol: Math.pow(10, (c.gain ?? -9) / 20), lane });
}

// ---------- index.html ----------
const f3 = (x) => (+x).toFixed(3);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const caps = TL.chunks.map((c, i) => `      <div id="cap-${String(i + 1).padStart(2, '0')}" class="clip cap" data-start="${f3(c.start)}" data-duration="${f3(c.end - c.start)}" data-track-index="2"><span>${esc(c.text)}</span></div>`).join('\n');
const ec = TL.endcard;
const ecStart = ec ? ec.start : D;
const vars = [
  { id: 'endTitle', type: 'string', label: 'End card title', default: ec?.title || brand.channel },
  { id: 'endLine1', type: 'string', label: 'End card question', default: ec?.line1 || '' },
  { id: 'endLine2', type: 'string', label: 'End card follow line', default: ec?.line2 || '' },
];
const html = `<!doctype html>
<html lang="en" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>
<head>
<meta charset="utf-8">
<title>${esc(slug)}</title>
<script src="lib/gsap.min.js"></script>
<style>
  @font-face { font-family: 'Inter'; font-weight: 800; src: url('assets/fonts/inter-800.woff2') format('woff2'); }
  @font-face { font-family: 'Inter'; font-weight: 900; src: url('assets/fonts/inter-900.woff2') format('woff2'); }
  @font-face { font-family: 'Luckiest Guy'; font-weight: 400; src: url('assets/fonts/luckiest-guy.woff2') format('woff2'); }
  html, body { margin: 0; background: #000; }
  #main { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #000; }
  #stage { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; z-index: 1; }
  /* subtitles – measured from the reference videos: centred, baseline ≈ 75 % height, white heavy sans, thin dark outline + soft shadow */
  .cap { position: absolute; left: 0; top: 1376px; width: 1080px; z-index: 3; text-align: center; }
  .cap span { display: inline-block; max-width: 900px; font: 800 64px/1.05 'Inter', sans-serif; letter-spacing: -0.02em; color: #fff;
    -webkit-text-stroke: 8px rgba(10,10,10,0.95); paint-order: stroke fill; text-shadow: 0 4px 14px rgba(0,0,0,0.55); white-space: nowrap; }
  #endcard { position: absolute; inset: 0; z-index: 4; }
  #ec-dim { position: absolute; inset: 0; background: rgba(0,0,0,0.28); }
  #ec-title { position: absolute; left: 60px; right: 60px; top: 230px; text-align: center; font: 400 128px/1 'Luckiest Guy', sans-serif; color: #ffd23a;
    background: linear-gradient(#ffe14d, #ff8a1f); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-text-stroke: 0; filter: drop-shadow(0 8px 0 #3a1600) drop-shadow(0 0 10px #3a1600); }
  .ec-pill { position: absolute; left: 50%; min-width: 540px; padding: 26px 54px; border-radius: 60px; font: 800 52px/1 'Inter', sans-serif; text-align: center;
    box-shadow: 0 8px 20px rgba(0,0,0,0.35); outline: 6px dashed rgba(255,255,255,0.9); outline-offset: -16px; white-space: nowrap; }
  #ec-line1 { top: 520px; background: #1c7cff; color: #fff; }
  #ec-line2 { top: 670px; background: #fff; color: #111; outline-color: rgba(28,124,255,0.6); }
</style>
</head>
<body>
  <div id="main" data-composition-id="main" data-start="0" data-duration="${f3(D)}" data-width="1080" data-height="1920" data-fps="30">
    <canvas id="stage" class="clip" width="1080" height="1920" data-start="0" data-duration="${f3(D)}" data-track-index="0"></canvas>
    <div id="captions" data-track-kind="captions">
${caps}
    </div>
${ec ? `    <div id="endcard" class="clip" data-start="${f3(ecStart)}" data-duration="${f3(D - ecStart)}" data-track-index="1" data-layout-allow-overflow>
      <div id="ec-dim"></div>
      <div id="ec-title" data-var-text="endTitle">${esc(vars[0].default)}</div>
      <div id="ec-line1" class="ec-pill" data-var-text="endLine1">${esc(vars[1].default)}</div>
      <div id="ec-line2" class="ec-pill" data-var-text="endLine2">${esc(vars[2].default)}</div>
    </div>` : ''}
    <audio id="voice" class="clip" src="assets/audio/voice.wav" data-start="0" data-duration="${f3(Math.min(D, voice.end + 0.5))}" data-track-index="3" data-volume="1"></audio>
${sfxClips.map((s) => `    <audio id="${s.id}" class="clip" src="${s.src}" data-start="${f3(s.start)}" data-duration="${f3(s.dur)}" data-track-index="${4 + s.lane}" data-volume="${s.vol.toFixed(3)}"></audio>`).join('\n')}
  </div>

  <script>
    // root timeline: end card motion (pop with overshoot, pills slide up with stagger)
    window.__timelines = window.__timelines || {};
    const tl = gsap.timeline({ paused: true });
${ec ? `    tl.fromTo('#ec-dim', { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' }, ${f3(ecStart)});
    tl.fromTo('#ec-title', { scale: 0, rotation: -3 }, { scale: 1, rotation: -3, duration: 0.45, ease: 'back.out(2.2)' }, ${f3(ecStart)});
    tl.fromTo('#ec-line1', { xPercent: -50, y: 140, opacity: 0 }, { xPercent: -50, y: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, ${f3(ecStart + 0.35)});
    tl.fromTo('#ec-line2', { xPercent: -50, y: 140, opacity: 0 }, { xPercent: -50, y: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, ${f3(ecStart + 0.6)});` : ''}
    tl.set({}, {}, ${f3(D)});
    window.__timelines['main'] = tl;
  </script>
  <script type="module">
    // 3D layer: the engine renders the shot active at the seek time into #stage
    import { createDirector } from './lib/engine/director.js';
    import TL from './lib/timeline.js';
    window.__hf = window.__hf || {};
    window.__hf.buildReady = window.__hf.buildReady || {};
    let dir = null, pending = null;
    const gl = document.createElement('canvas');
    gl.width = 1080; gl.height = 1920;
    window.__hf.buildReady.scene3d = (async () => {
      dir = await createDirector({ glCanvas: gl, outCanvas: document.getElementById('stage'), timeline: TL, episodeUrl: new URL('lib/episode.js', document.baseURI).href, overlays: false });
      dir.drawFrame(pending ?? 0);
      const px = new Uint8Array(4), g = dir.world.renderer.getContext();
      g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); // make the software GPU finish the first (slowest) frame inside setup
    })();
    window.addEventListener('hf-seek', (e) => {
      const t = Math.min(e.detail.time, ${f3(D - 0.001)});
      if (dir) dir.drawFrame(t); else pending = t;
    });
  </script>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log(`HyperFrames project -> ${OUT}  (${D.toFixed(1)} s, ${TL.shots.length} shots, ${TL.chunks.length} caption clips, ${sfxClips.length} sfx clips, voice: ${voice.engine})`);
