// Director: loads an episode, maps absolute time -> active shot, poses the world,
// renders the 3D frame, composites subtitles / end card, returns a JPEG data URL.
import * as THREE from 'three';
import { World, W, H } from './world.js';
import { Character, POSES, mixPose, addPose, walkPose, idleBreath } from './character.js';
import * as props from './props.js';
import * as anim from './anim.js';
import * as cam from './camera.js';
import { drawSubtitle, drawEndCard } from './overlay.js';

let world, ep, TL, out, outX, sets = [];

function activeAt(list, T) {
  for (let i = list.length - 1; i >= 0; i--) if (T >= list[i].start) return list[i];
  return list[0];
}

function makeCtx(shot, T) {
  const t = T - shot.start, dur = shot.end - shot.start;
  const segById = TL.segById;
  const seg = (id) => {
    const s = segById[id];
    if (!s) throw new Error('unknown segment id ' + id);
    return s;
  };
  return {
    T, t, dur, u: anim.clamp(t / dur),
    seg,
    /** local time (relative to shot start) when segment `id` (optionally its n-th word) starts */
    at: (id, word = 0) => { const s = seg(id); return (s.words[word] ? s.words[word].start : s.start) - shot.start; },
    /** local time when segment ends */
    end: (id) => seg(id).end - shot.start,
    /** seconds since segment / word start (negative before) */
    since: (id, word = 0) => T - (seg(id).words[word] ? seg(id).words[word].start : seg(id).start),
  };
}

function renderScene(T) {
  const shot = activeAt(TL.shots, T);
  const def = ep.shots[shot.key];
  if (!def) throw new Error('episode has no shot ' + shot.key);
  for (const s of sets) s.visible = false;
  const shown = Array.isArray(def.set) ? def.set : [def.set];
  for (const s of shown) if (s) s.visible = true;
  if (world.presetName !== (def.preset || 'sunset') || def.presetOverrides) world.preset(def.preset || 'sunset', def.presetOverrides || {});
  const ctx = makeCtx(shot, T);
  const c = def.apply(ctx) || {};
  world.camera.position.copy(c.pos);
  world.camera.fov = c.fov ?? 40;
  world.camera.updateProjectionMatrix();
  world.camera.up.set(...(c.up || [0, 1, 0]));
  world.camera.lookAt(c.look);
  if (c.roll) world.camera.rotateZ(c.roll);
  const focus = c.focus ?? c.pos.distanceTo(c.look);
  world.dof(focus, c.dof ?? 0, c.maxblur ?? 0.006);
  world.shadowFocus(c.shadowCenter || c.look, c.shadowSize || def.shadowSize || 10);
  world.render();
  return def;
}

window.setup = async (episodePath, timeline) => {
  await document.fonts.load('800 64px Inter');
  await document.fonts.load('400 100px "Luckiest Guy"');
  world = window.__world = new World(document.getElementById('gl'));
  world.gtao.enabled = !timeline.fast;
  world.aoAllowed = !timeline.fast;
  out = document.getElementById('out');
  outX = out.getContext('2d');
  TL = timeline;
  TL.segById = Object.fromEntries(TL.segments.map((s) => [s.id, s]));
  const mod = await import(episodePath + '?v=' + Date.now());
  const api = { THREE, world, scene: world.scene, Character, POSES, mixPose, addPose, walkPose, idleBreath, props, anim, cam, brand: timeline.brand || {} };
  ep = await mod.default(api);
  // every top-level set registered by the episode is toggled per shot
  sets = ep.sets || [];
  for (const s of sets) world.scene.add(s);
  // warm up shader compilation for every set
  for (const s of sets) s.visible = true;
  world.renderer.compile(world.scene, world.camera);
  return { shots: Object.keys(ep.shots) };
};

window.renderAt = (T, quality = 0.9) => {
  const shot = activeAt(TL.shots, T);
  const def = ep.shots[shot.key];
  const blurN = def.blur ? Math.max(2, def.blur) : 1;
  outX.globalAlpha = 1;
  for (let i = 0; i < blurN; i++) {
    // sub-frame accumulation = real motion blur (180° shutter) for fast shots
    const tt = blurN === 1 ? T : T - (1 / 30) * 0.5 * (i / (blurN - 1));
    renderScene(Math.max(shot.start, tt));
    outX.globalAlpha = 1 / (i + 1);
    outX.drawImage(world.renderer.domElement, 0, 0);
  }
  outX.globalAlpha = 1;
  // subtitles
  const sub = TL.chunks.find((c) => T >= c.start && T < c.end);
  const ec = TL.endcard;
  if (ec && T >= ec.start) drawEndCard(outX, T - ec.start, W, H, ec);
  if (sub && !(ec && T >= ec.start && ec.hideSubs)) drawSubtitle(outX, sub.text, W);
  return out.toDataURL('image/jpeg', quality);
};

window.ready = true;
