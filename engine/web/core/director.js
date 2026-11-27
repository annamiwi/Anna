// Director: loads an episode, maps absolute time -> active shot, poses the world,
// renders the 3D frame and (optionally) composites subtitles / end card.
// Used by two hosts:
//   * web/index.html  – the engine's own frame renderer (render.mjs)
//   * HyperFrames     – hf-entry.js draws the 3D layer, captions/end card are HTML clips
import * as THREE from 'three';
import { World, W, H } from './world.js';
import { Character, POSES, mixPose, addPose, walkPose, idleBreath } from './character.js';
import * as props from './props.js';
import * as anim from './anim.js';
import * as cam from './camera.js';
import { drawSubtitle, drawEndCard } from './overlay.js';

/**
 * Automatic alternate angle for sub-cut #k of a shot: punch-in (closer, tighter) or a side switch
 * (orbit ±20° around the subject, slightly higher/lower). Deterministic per shot + index.
 */
function autoAngle(c, k, key, interior = false) {
  const look = c.look.clone();
  const off = c.pos.clone().sub(look);
  const h = [...key].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const mode = (k + h) % 3;
  if (interior) {
    // inside rooms the camera must never cross a wall: keep its x/z footprint, only change distance/height
    if (mode === 0) return { ...c, pos: look.clone().add(off.multiplyScalar(0.62)), fov: (c.fov ?? 40) * 0.92, dof: Math.max(c.dof ?? 0, 0.3) };
    const p = c.pos.clone();
    if (mode === 1) { p.y = Math.max(0.25, look.y - 0.35 + (p.y - look.y) * 0.25); return { ...c, pos: p.lerp(look, 0.15), fov: (c.fov ?? 40) + 4 }; } // low angle
    p.y = Math.min(2.65, p.y + 0.7); return { ...c, pos: p.lerp(look, 0.2), fov: (c.fov ?? 40) * 0.95 }; // high angle
  }
  if (mode === 0) { // punch-in
    return { ...c, pos: look.clone().add(off.multiplyScalar(0.62)), fov: (c.fov ?? 40) * 0.92, dof: Math.max(c.dof ?? 0, 0.3) };
  }
  const sign = (k + h) % 2 ? 1 : -1;
  const a = sign * (mode === 1 ? 0.38 : 0.28);
  const x = off.x * Math.cos(a) - off.z * Math.sin(a), z = off.x * Math.sin(a) + off.z * Math.cos(a);
  const scale = mode === 1 ? 0.85 : 1.12;
  return { ...c, pos: look.clone().add(new c.pos.constructor(x * scale, off.y * (mode === 1 ? 0.7 : 1.25) * scale, z * scale)) };
}

function activeAt(list, T) {
  for (let i = list.length - 1; i >= 0; i--) if (T >= list[i].start) return list[i];
  return list[0];
}

/**
 * @param {object} o
 * @param {HTMLCanvasElement} o.glCanvas   WebGL canvas (may be hidden)
 * @param {HTMLCanvasElement} o.outCanvas  2D canvas that receives the final frame
 * @param {object} o.timeline              timeline.json (shots, segments, chunks, endcard)
 * @param {string} o.episodeUrl            URL of episode.js
 * @param {boolean} [o.overlays=true]      draw subtitles + end card into the canvas
 */
export async function createDirector({ glCanvas, outCanvas, timeline, episodeUrl, overlays = true }) {
  try {
    await document.fonts.load('800 64px Inter');
    await document.fonts.load('400 100px "Luckiest Guy"');
  } catch {}
  const world = new World(glCanvas);
  world.gtao.enabled = !timeline.fast;
  const outX = outCanvas.getContext('2d');
  const TL = timeline;
  TL.segById = Object.fromEntries(TL.segments.map((s) => [s.id, s]));
  const mod = await import(episodeUrl);
  const api = { THREE, world, scene: world.scene, Character, POSES, mixPose, addPose, walkPose, idleBreath, props, anim, cam, brand: TL.brand || {} };
  const ep = await mod.default(api);
  const sets = ep.sets || [];
  for (const s of sets) world.scene.add(s);
  for (const s of sets) s.visible = true;
  if (world.renderer.compileAsync) await world.renderer.compileAsync(world.scene, world.camera);
  else world.renderer.compile(world.scene, world.camera);

  const makeCtx = (shot, T) => {
    // sub-cuts share the parent shot's clock so animation / camera moves continue across the cut
    shot = { ...shot, start: shot.parentStart ?? shot.start, end: shot.parentEnd ?? shot.end };
    const t = T - shot.start, dur = shot.end - shot.start;
    const seg = (id) => {
      const s = TL.segById[id];
      if (!s) throw new Error('unknown segment id ' + id);
      return s;
    };
    const wordStart = (id, word) => { const s = seg(id); return s.words[word] ? s.words[word].start : s.start; };
    return {
      T, t, dur, u: anim.clamp(t / dur), seg,
      /** local time (relative to shot start) when line `id` (optionally its n-th word) starts */
      at: (id, word = 0) => wordStart(id, word) - shot.start,
      /** local time when the line ends */
      end: (id) => seg(id).end - shot.start,
      /** seconds since line / word start (negative before) */
      since: (id, word = 0) => T - wordStart(id, word),
    };
  };

  const renderScene = (T) => {
    const shot = activeAt(TL.shots, T);
    const def = ep.shots[shot.key];
    if (!def) throw new Error('episode has no shot ' + shot.key);
    for (const s of sets) s.visible = false;
    for (const s of [].concat(def.set)) if (s) s.visible = true;
    if (world.presetName !== (def.preset || 'sunset') || def.presetOverrides) world.preset(def.preset || 'sunset', def.presetOverrides || {});
    const ctx = makeCtx(shot, T);
    ctx.sub = shot.sub || 0; ctx.subCount = shot.subCount || 1;
    let c = def.apply(ctx) || {};
    if (ctx.sub > 0 && !def.noSubcuts) c = def.angle ? def.angle(ctx, c) : autoAngle(c, ctx.sub, shot.key, def.interior ?? ['indoor', 'night'].includes(def.preset || 'sunset'));
    world.camera.position.copy(c.pos);
    world.camera.fov = c.fov ?? 40;
    world.camera.updateProjectionMatrix();
    world.camera.up.set(...(c.up || [0, 1, 0]));
    world.camera.lookAt(c.look);
    if (c.roll) world.camera.rotateZ(c.roll);
    world.dof(c.focus ?? c.pos.distanceTo(c.look), c.dof ?? 0, c.maxblur ?? 0.006);
    world.shadowFocus(c.shadowCenter || c.look, c.shadowSize || def.shadowSize || 10);
    world.render();
  };

  /** draw the complete frame for absolute time T into outCanvas */
  const drawFrame = (T) => {
    const shot = activeAt(TL.shots, T);
    const def = ep.shots[shot.key];
    const blurN = def.blur ? Math.max(2, def.blur) : 1;
    for (let i = 0; i < blurN; i++) {
      // sub-frame accumulation = real motion blur (180° shutter) for fast shots
      const tt = blurN === 1 ? T : T - (1 / 30) * 0.5 * (i / (blurN - 1));
      renderScene(Math.max(shot.parentStart ?? shot.start, tt));
      outX.globalAlpha = 1 / (i + 1);
      outX.drawImage(world.renderer.domElement, 0, 0, outCanvas.width, outCanvas.height);
    }
    outX.globalAlpha = 1;
    if (!overlays) return;
    const sub = TL.chunks.find((c) => T >= c.start && T < c.end);
    const ec = TL.endcard;
    if (ec && T >= ec.start) drawEndCard(outX, T - ec.start, W, H, ec);
    if (sub && !(ec && T >= ec.start && ec.hideSubs)) drawSubtitle(outX, sub.text, W);
  };

  return { world, ep, drawFrame, shots: Object.keys(ep.shots) };
}

// ---- standalone host (web/index.html, driven by render.mjs) ----
if (document.getElementById('gl') && document.getElementById('out')) {
  let dir;
  window.setup = async (episodePath, timeline) => {
    dir = await createDirector({ glCanvas: document.getElementById('gl'), outCanvas: document.getElementById('out'), timeline, episodeUrl: episodePath + '?v=' + Date.now() });
    window.__world = dir.world;
    return { shots: dir.shots };
  };
  window.renderAt = (T, quality = 0.9) => {
    dir.drawFrame(T);
    return document.getElementById('out').toDataURL('image/jpeg', quality);
  };
  window.ready = true;
}
