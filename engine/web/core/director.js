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
    const c = def.apply(makeCtx(shot, T)) || {};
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
      renderScene(Math.max(shot.start, tt));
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
