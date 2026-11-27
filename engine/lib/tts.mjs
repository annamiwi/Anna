// Voice-over generation.
//  * ElevenLabs (default): one request per script line with previous_text/next_text so the
//    prosody flows like one continuous read, but every line is cached separately (editing one
//    line only re-generates that line) and has exact character timestamps.
//  * espeak-ng fallback (offline, robotic) – ONLY for timing previews when no API key works.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const API = 'https://api.elevenlabs.io/v1';

function sh(cmd, args) {
  return execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] }).toString();
}

export function durationOf(file) {
  return parseFloat(sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]));
}

/** key header: the cloud proxy injects the real key, locally use ELEVENLABS_API_KEY */
function headers() {
  return { 'xi-api-key': process.env.ELEVENLABS_API_KEY || 'proxy-injected', 'content-type': 'application/json' };
}

export async function elevenAvailable() {
  try {
    const r = await fetch(`${API}/user`, { headers: headers() });
    return r.ok;
  } catch {
    return false;
  }
}

function wordsFromAlignment(text, al) {
  const words = [];
  let cur = null;
  const chars = al.characters, st = al.character_start_times_seconds, en = al.character_end_times_seconds;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (/\s/.test(ch)) { if (cur) { words.push(cur); cur = null; } continue; }
    if (!cur) cur = { text: '', start: st[i], end: en[i] };
    cur.text += ch;
    cur.end = en[i];
  }
  if (cur) words.push(cur);
  return words;
}

function espeakLine(line, voice, cacheDir) {
  const key = crypto.createHash('sha1').update('esp' + line + (voice.espeak || '')).digest('hex').slice(0, 16);
  const wav = path.join(cacheDir, `es_${key}.wav`);
  if (!fs.existsSync(wav)) {
    const raw = wav + '.raw.wav';
    sh('espeak-ng', ['-v', voice.espeak || 'en-gb+f3', '-s', '165', '-p', '38', '-w', raw, line]);
    sh('ffmpeg', ['-y', '-v', 'error', '-i', raw, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ar', '44100', '-ac', '1', wav]);
    fs.unlinkSync(raw);
  }
  const dur = durationOf(wav);
  // approximate word timings proportionally to word length
  const toks = line.split(/\s+/).filter(Boolean);
  const total = toks.reduce((a, w) => a + w.length + 1, 0);
  let acc = 0;
  const words = toks.map((w) => {
    const s = (acc / total) * dur;
    acc += w.length + 1;
    return { text: w, start: s, end: (acc / total) * dur };
  });
  return { wav, words, trimStart: 0, dur };
}

/** pause after a line, measured from the references (≈0.12 s after commas, ≈0.3 s after sentences) */
export function defaultGap(line) {
  const t = line.trim();
  if (/[.!?…]$/.test(t)) return 0.3;
  if (/[,;:]$/.test(t)) return 0.1;
  return 0.04;
}

/**
 * ElevenLabs, whole script in ONE request (continuous, natural read – no stitched lines, no clipped
 * word endings). Line timings are recovered from the character alignment. A line may carry
 * `pause: seconds` -> an SSML <break/> is inserted after it (dramatic beat).
 */
async function elevenWhole(lines, voice, cacheDir) {
  let text = '';
  const ranges = [];
  lines.forEach((s, i) => {
    if (i) text += ' ';
    const from = text.length;
    text += s.say.trim();
    ranges.push([from, text.length]);
    if (s.pause && s.pause > 0.05 && i < lines.length - 1) text += ` <break time="${Math.min(3, s.pause).toFixed(1)}s" />`;
  });
  const body = {
    text,
    model_id: voice.model || 'eleven_multilingual_v2',
    voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true, speed: 1.0, ...(voice.settings || {}) },
  };
  const key = crypto.createHash('sha1').update(JSON.stringify(['whole', voice.id, body])).digest('hex').slice(0, 16);
  const mp3 = path.join(cacheDir, `elw_${key}.mp3`), js = path.join(cacheDir, `elw_${key}.json`);
  if (!fs.existsSync(mp3)) {
    const r = await fetch(`${API}/text-to-speech/${voice.id}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: headers(), body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${await r.text()}`);
    const d = await r.json();
    fs.writeFileSync(mp3, Buffer.from(d.audio_base64, 'base64'));
    fs.writeFileSync(js, JSON.stringify(d.alignment));
  }
  const al = JSON.parse(fs.readFileSync(js, 'utf8'));
  const chars = al.characters.join('');
  if (chars !== text) throw new Error('ElevenLabs alignment does not match the input text');
  const st = al.character_start_times_seconds, en = al.character_end_times_seconds;
  const segments = lines.map((s, i) => {
    const [a, b] = ranges[i];
    const words = [];
    let cur = null;
    for (let k = a; k < b; k++) {
      if (/\s/.test(text[k])) { if (cur) { words.push(cur); cur = null; } continue; }
      if (!cur) cur = { text: '', start: st[k], end: en[k] };
      cur.text += text[k];
      cur.end = en[k];
    }
    if (cur) words.push(cur);
    return { id: s.id, text: s.say, start: words[0].start, end: words.at(-1).end, words };
  });
  return { mp3, segments, end: en.at(-1) };
}

/**
 * Synthesize the full script.
 * script: [{ id, say, pause? }]  -> { wav, segments:[{id,text,start,end,words}], engine, end }
 */
export async function synthesize(script, voice, { cacheDir, outWav, engine = 'auto', lead = 0.08 }) {
  fs.mkdirSync(cacheDir, { recursive: true });
  let use = engine;
  if (use === 'auto') use = (await elevenAvailable()) ? 'eleven' : 'espeak';
  const lines = script.filter((s) => s.say && s.say.trim());
  if (use === 'eleven') {
    process.stdout.write(`  tts[eleven] whole script, ${lines.reduce((n, l) => n + l.say.length + 1, 0)} chars\n`);
    const r = await elevenWhole(lines, voice, cacheDir);
    // shift by `lead` so the first word starts right after frame 0 (hook subtitle on the first frame)
    const first = r.segments[0].start;
    const shift = lead - first;
    sh('ffmpeg', ['-y', '-v', 'error', '-i', r.mp3, '-af', shift >= 0 ? `adelay=${Math.round(shift * 1000)}:all=1` : `atrim=start=${(-shift).toFixed(3)},asetpts=PTS-STARTPTS`, '-ar', '44100', '-ac', '1', outWav]);
    const mv = (x) => x + shift;
    const segments = r.segments.map((g) => ({ ...g, start: mv(g.start), end: mv(g.end), words: g.words.map((w) => ({ ...w, start: mv(w.start), end: mv(w.end) })) }));
    return { wav: outWav, segments, engine: use, end: mv(r.end) };
  }
  // espeak fallback (timing preview only): lines laid out with reference-measured gaps
  const parts = [];
  for (let i = 0; i < lines.length; i++) parts.push({ s: lines[i], r: espeakLine(lines[i].say, voice, cacheDir) });
  let t = lead;
  const segments = [];
  const filters = [], inputs = [];
  parts.forEach(({ s, r }, i) => {
    const start = t;
    segments.push({ id: s.id, text: s.say, start, end: start + r.dur, words: r.words.map((w) => ({ text: w.text, start: start + w.start, end: start + w.end })) });
    inputs.push('-i', r.wav);
    filters.push(`[${i}:a]adelay=${Math.round(start * 1000)}:all=1[a${i}]`);
    t = start + r.dur + (s.pause ?? defaultGap(s.say));
  });
  const fc = filters.join(';') + ';' + parts.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${parts.length}:normalize=0:dropout_transition=0[v]`;
  sh('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', fc, '-map', '[v]', '-ar', '44100', '-ac', '1', outWav]);
  return { wav: outWav, segments, engine: use, end: t };
}

/** optional: ElevenLabs sound effects (text -> sfx), cached. Returns wav path or null */
export async function elevenSfx(prompt, seconds, cacheDir) {
  const key = crypto.createHash('sha1').update(prompt + seconds).digest('hex').slice(0, 16);
  const mp3 = path.join(cacheDir, `sfx_${key}.mp3`);
  if (!fs.existsSync(mp3)) {
    const r = await fetch(`${API}/sound-generation`, { method: 'POST', headers: headers(), body: JSON.stringify({ text: prompt, duration_seconds: seconds, prompt_influence: 0.5 }) });
    if (!r.ok) return null;
    fs.writeFileSync(mp3, Buffer.from(await r.arrayBuffer()));
  }
  return mp3;
}
