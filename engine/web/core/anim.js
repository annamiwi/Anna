// Animation helpers. Everything is a pure function of time so any frame can be
// rendered independently (deterministic, seekable, parallelisable).
import * as THREE from 'three';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const seg = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : clamp((t - a) / (b - a)));

export const ease = {
  linear: (u) => u,
  inSine: (u) => 1 - Math.cos((u * Math.PI) / 2),
  outSine: (u) => Math.sin((u * Math.PI) / 2),
  inOutSine: (u) => -(Math.cos(Math.PI * u) - 1) / 2,
  inCubic: (u) => u * u * u,
  outCubic: (u) => 1 - Math.pow(1 - u, 3),
  inOutCubic: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  inQuad: (u) => u * u,
  outQuad: (u) => 1 - (1 - u) * (1 - u),
  outQuart: (u) => 1 - Math.pow(1 - u, 4),
  inOutQuart: (u) => (u < 0.5 ? 8 * u ** 4 : 1 - Math.pow(-2 * u + 2, 4) / 2),
  outExpo: (u) => (u >= 1 ? 1 : 1 - Math.pow(2, -10 * u)),
  // overshoot "pop" used for every object that appears (reference: ~0.3-0.45 s, ~10% overshoot)
  outBack: (u, s = 1.70158) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2),
  outElastic: (u) =>
    u === 0 ? 0 : u === 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
  outBounce: (u) => {
    const n = 7.5625, d = 2.75;
    if (u < 1 / d) return n * u * u;
    if (u < 2 / d) return n * (u -= 1.5 / d) * u + 0.75;
    if (u < 2.5 / d) return n * (u -= 2.25 / d) * u + 0.9375;
    return n * (u -= 2.625 / d) * u + 0.984375;
  },
};

/** eased progress between t=a..b */
export const tween = (t, a, b, e = 'inOutCubic') => ease[e](seg(t, a, b));

/** scale factor for an object popping in at time `at` (0 before, overshoot, then 1) */
export const pop = (t, at, dur = 0.38) => (t < at ? 0 : ease.outBack(seg(t, at, at + dur), 2.2));

/** damped spring response 0->1 (physical-feeling settle, used for wobbles / landings) */
export const spring = (t, at, { freq = 3.2, damp = 4.5 } = {}) => {
  if (t < at) return 0;
  const x = t - at;
  return 1 - Math.exp(-damp * x) * Math.cos(2 * Math.PI * freq * x);
};

/** decaying wobble around 0 (impact shake / jiggle) */
export const wobble = (t, at, { amp = 1, freq = 6, damp = 6 } = {}) =>
  t < at ? 0 : amp * Math.exp(-damp * (t - at)) * Math.sin(2 * Math.PI * freq * (t - at));

/** ballistic fall: y(t) under gravity from height h, with optional bounce */
export const fall = (t, at, h, { g = 9.81, bounce = 0.25 } = {}) => {
  if (t < at) return h;
  let x = t - at;
  const t1 = Math.sqrt((2 * h) / g);
  if (x < t1) return h - 0.5 * g * x * x;
  x -= t1;
  const v = g * t1 * bounce;
  const t2 = (2 * v) / g;
  if (x < t2) return v * x - 0.5 * g * x * x;
  return 0;
};

/** deterministic pseudo random */
export const rand = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** smooth value noise in [-1,1] for subtle handheld drift */
export const noise1 = (x, seed = 0) => {
  const i = Math.floor(x), f = x - i;
  const a = rand(i + seed * 101) * 2 - 1, b = rand(i + 1 + seed * 101) * 2 - 1;
  const u = f * f * (3 - 2 * f);
  return a + (b - a) * u;
};

export const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const lerpV = (a, b, u) => new THREE.Vector3(lerp(a[0] ?? a.x, b[0] ?? b.x, u), lerp(a[1] ?? a.y, b[1] ?? b.y, u), lerp(a[2] ?? a.z, b[2] ?? b.z, u));

/** piecewise keyframes: keys = [[time, value(number|array)], ...], per-segment easing */
export function keys(t, list, e = 'inOutCubic') {
  if (t <= list[0][0]) return list[0][1];
  for (let i = 0; i < list.length - 1; i++) {
    const [t0, v0] = list[i], [t1, v1, e1] = list[i + 1];
    if (t <= t1) {
      const u = ease[e1 || e](seg(t, t0, t1));
      if (Array.isArray(v0)) return v0.map((x, k) => lerp(x, v1[k], u));
      return lerp(v0, v1, u);
    }
  }
  return list[list.length - 1][1];
}
