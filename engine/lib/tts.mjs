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

async function elevenLine(line, prev, next, voice, cacheDir) {
  const body = {
    text: line,
    model_id: voice.model || 'eleven_multilingual_v2',
    previous_text: prev || undefined,
    next_text: next || undefined,
    voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true, speed: 1.0, ...(voice.settings || {}) },
  };
  const key = crypto.createHash('sha1').update(JSON.stringify([voice.id, body])).digest('hex').slice(0, 16);
  const mp3 = path.join(cacheDir, `el_${key}.mp3`), js = path.join(cacheDir, `el_${key}.json`);
  if (!fs.existsSync(mp3)) {
    const r = await fetch(`${API}/text-to-speech/${voice.id}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: headers(), body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${await r.text()}`);
    const d = await r.json();
    fs.writeFileSync(mp3, Buffer.from(d.audio_base64, 'base64'));
    fs.writeFileSync(js, JSON.stringify(d.alignment || d.normalized_alignment));
  }
  const al = JSON.parse(fs.readFileSync(js, 'utf8'));
  const words = wordsFromAlignment(line, al);
  const wav = mp3.replace('.mp3', '.wav');
  if (!fs.existsSync(wav)) sh('ffmpeg', ['-y', '-v', 'error', '-i', mp3, '-ar', '44100', '-ac', '1', wav]);
  // trim leading/trailing silence reported by the alignment
  const speechStart = Math.max(0, (words[0]?.start ?? 0) - 0.03);
  const speechEnd = (words.at(-1)?.end ?? durationOf(wav)) + 0.06;
  return { wav, words: words.map((w) => ({ ...w, start: w.start - speechStart, end: w.end - speechStart })), trimStart: speechStart, dur: speechEnd - speechStart };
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
 * Synthesize the full script.
 * script: [{ id, say, pause? }]  -> { wav, segments:[{id,text,start,end,words}], engine }
 */
export async function synthesize(script, voice, { cacheDir, outWav, engine = 'auto', lead = 0.08 }) {
  fs.mkdirSync(cacheDir, { recursive: true });
  let use = engine;
  if (use === 'auto') use = (await elevenAvailable()) ? 'eleven' : 'espeak';
  const lines = script.filter((s) => s.say && s.say.trim());
  const parts = [];
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i];
    const prev = lines.slice(Math.max(0, i - 2), i).map((x) => x.say).join(' ');
    const next = lines[i + 1]?.say;
    const r = use === 'eleven' ? await elevenLine(s.say, prev, next, voice, cacheDir) : espeakLine(s.say, voice, cacheDir);
    parts.push({ s, r });
    process.stdout.write(`  tts[${use}] ${i + 1}/${lines.length}\r`);
  }
  process.stdout.write('\n');
  // lay out on the timeline
  let t = lead;
  const segments = [];
  const filters = [], inputs = [];
  parts.forEach(({ s, r }, i) => {
    const start = t;
    segments.push({ id: s.id, text: s.say, start, end: start + r.dur, words: r.words.map((w) => ({ text: w.text, start: start + w.start, end: start + w.end })) });
    inputs.push('-i', r.wav);
    filters.push(`[${i}:a]atrim=start=${r.trimStart.toFixed(3)}:duration=${r.dur.toFixed(3)},asetpts=PTS-STARTPTS,adelay=${Math.round(start * 1000)}:all=1[a${i}]`);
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
