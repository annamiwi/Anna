// Sound design. The references use NO music bed: dry narration (-14 LUFS) plus short,
// cartoon-ish foley hits on every visual event (pop when objects appear, whoosh on fast
// moves, thud/crash on falls, mechanical clanks when things are bolted on).
// These are synthesised with ffmpeg so the pipeline works offline; if ElevenLabs works,
// `sfxPrompts` are used instead for richer sounds.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { elevenSfx } from './tts.mjs';

const SR = 44100;
// aevalsrc expressions (t = seconds)
const SYNTH = {
  pop: { d: 0.16, e: "0.9*sin(2*PI*(500*t+5200*t*t))*exp(-28*t)" },
  pop2: { d: 0.2, e: "0.8*sin(2*PI*(380*t+3000*t*t))*exp(-22*t)+0.2*sin(2*PI*1600*t)*exp(-40*t)" },
  whoosh: { d: 0.55, noise: true, af: "bandpass=f=900:w=1400,volume='sin(PI*t/0.55)^2*3':eval=frame,afade=t=out:st=0.45:d=0.1" },
  swish: { d: 0.3, noise: true, af: "highpass=f=1500,volume='sin(PI*t/0.3)^2*2.5':eval=frame" },
  thud: { d: 0.45, e: "0.95*sin(2*PI*(110*t-90*t*t))*exp(-9*t)" , mixNoise: "lowpass=f=400,volume='1.2*exp(-14*t)':eval=frame" },
  crash: { d: 1.2, noise: true, af: "lowpass=f=3500,volume='1.6*exp(-3.5*t)':eval=frame" , plus: 'thud' },
  clank: { d: 0.5, e: "0.35*(sin(2*PI*523*t)+sin(2*PI*1247*t)*0.8+sin(2*PI*1987*t)*0.6+sin(2*PI*3110*t)*0.4)*exp(-9*t)" },
  ding: { d: 0.9, e: "0.4*(sin(2*PI*1318*t)+0.5*sin(2*PI*2637*t))*exp(-4.5*t)" },
  spark: { d: 0.45, noise: true, af: "highpass=f=3000,volume='2.2*(0.5+0.5*sin(2*PI*37*t))*exp(-6*t)':eval=frame" },
  boing: { d: 0.6, e: "0.7*sin(2*PI*(180*t+220*sin(2*PI*7*t)/(2*PI*7)+300*t*t))*exp(-4*t)" },
  riser: { d: 1.2, noise: true, af: "bandpass=f=1200:w=1800,volume='(t/1.2)^2*3':eval=frame" },
  tick: { d: 0.06, e: "0.6*sin(2*PI*2400*t)*exp(-90*t)" },
  motor: { d: 1.4, e: "0.35*(sin(2*PI*55*t)+0.6*sin(2*PI*110*t+sin(2*PI*9*t))+0.3*sin(2*PI*165*t))*(1-exp(-12*t))*exp(-0.4*t)" },
  blast: { d: 1.6, noise: true, af: "lowpass=f=1800,volume='2.0*(1-exp(-20*t))*exp(-1.6*t)':eval=frame" },
  zip: { d: 0.25, e: "0.5*sin(2*PI*(300*t+6000*t*t))*exp(-6*t)" },
  trip: { d: 0.35, e: "0.6*sin(2*PI*(900*t-1500*t*t))*exp(-8*t)" },
  powerup: { d: 0.9, e: "0.35*sin(2*PI*(220*t+700*t*t))*(1-exp(-30*t))*exp(-1.5*t)" },
  powerdown: { d: 0.9, e: "0.35*sin(2*PI*(700*t-330*t*t))*exp(-2.5*t)" },
  hum: { d: 2.0, e: "0.18*(sin(2*PI*100*t)+0.5*sin(2*PI*200*t))*(1-exp(-8*t))" },
};

function run(args) {
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], { stdio: ['ignore', 'pipe', 'pipe'] });
}

function synth(name, file) {
  const s = SYNTH[name];
  if (!s) throw new Error('unknown sfx ' + name);
  const tmp = [];
  if (s.noise) {
    run(['-f', 'lavfi', '-i', `anoisesrc=d=${s.d}:c=pink:r=${SR}:a=0.5`, '-af', s.af, '-ar', SR, '-ac', '1', file]);
  } else {
    run(['-f', 'lavfi', '-i', `aevalsrc='${s.e}':d=${s.d}:s=${SR}`, '-ar', SR, '-ac', '1', file]);
  }
  if (s.mixNoise) {
    const n = file + '.n.wav';
    run(['-f', 'lavfi', '-i', `anoisesrc=d=${s.d}:c=brown:r=${SR}:a=0.6`, '-af', s.mixNoise, n]);
    const m = file + '.m.wav';
    run(['-i', file, '-i', n, '-filter_complex', 'amix=inputs=2:normalize=0', m]);
    fs.renameSync(m, file);
    tmp.push(n);
  }
  if (s.plus) {
    const p = file + '.p.wav';
    synth(s.plus, p);
    const m = file + '.m.wav';
    run(['-i', file, '-i', p, '-filter_complex', 'amix=inputs=2:normalize=0', m]);
    fs.renameSync(m, file);
    tmp.push(p);
  }
  tmp.forEach((f) => fs.existsSync(f) && fs.unlinkSync(f));
}

export async function sfxFile(name, cacheDir, { prompts = {}, useEleven = false } = {}) {
  fs.mkdirSync(cacheDir, { recursive: true });
  if (useEleven && prompts[name]) {
    const [prompt, secs] = prompts[name];
    const f = await elevenSfx(prompt, secs, cacheDir);
    if (f) return f;
  }
  const f = path.join(cacheDir, `syn_${name}.wav`);
  if (!fs.existsSync(f)) synth(name, f);
  return f;
}

/** mix voice + sfx events -> final loudness-normalised stereo wav (-14 LUFS, TikTok norm) */
export async function mix({ voiceWav, events, duration, outWav, cacheDir, prompts, useEleven }) {
  const inputs = ['-i', voiceWav];
  const filters = [`[0:a]apad=whole_dur=${duration.toFixed(3)}[v]`];
  const labels = ['[v]'];
  let i = 1;
  for (const ev of events) {
    const f = await sfxFile(ev.sound, cacheDir, { prompts, useEleven });
    inputs.push('-i', f);
    const g = ev.gain ?? -9;
    filters.push(`[${i}:a]volume=${g}dB,adelay=${Math.max(0, Math.round(ev.time * 1000))}:all=1[s${i}]`);
    labels.push(`[s${i}]`);
    i++;
  }
  const fc = filters.join(';') + `;${labels.join('')}amix=inputs=${labels.length}:normalize=0:dropout_transition=0,atrim=0:${duration.toFixed(3)},loudnorm=I=-14:TP=-1.5:LRA=7[out]`;
  run([...inputs, '-filter_complex', fc, '-map', '[out]', '-ar', '44100', '-ac', '2', outWav]);
  return outWav;
}

export const SFX_NAMES = Object.keys(SYNTH);
