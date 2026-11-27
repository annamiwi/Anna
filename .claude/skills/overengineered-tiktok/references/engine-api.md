# Engine API (engine/)

Pipeline: `episode.js` script → ElevenLabs voice (per-line, cached, char timestamps) → timeline
(shots cut on phrase starts, subtitle cards) → three.js scene rendered frame-by-frame in headless
Chromium (SwiftShader, ~0.3–0.6 s/frame incl. post FX) → JPEG frames → ffmpeg H.264 + voice/SFX mix at -14 LUFS.

```
engine/
  render.mjs              CLI (see below)
  config/brand.json       channel name, catchphrase, character description, voice id/settings, end card text
  lib/tts.mjs             ElevenLabs TTS with timestamps (+ espeak-ng fallback for timing previews)
  lib/sfx.mjs             synthesised SFX library + final mix/loudnorm
  lib/timeline.mjs        shots / subtitle chunking / sfx cue resolution
  web/core/world.js       renderer, soft shadows, GTAO, bloom, DOF, lighting presets (sunset/day/indoor/dusk/night)
  web/core/character.js   Gizmo rig: Character class, POSES, mixPose, addPose, walkPose, idleBreath
  web/core/props.js       prop library + procedural textures
  web/core/anim.js        easing, tween, pop, spring, wobble, fall, keys, rand, noise1
  web/core/camera.js      move, orbit, drift, shake
  web/core/overlay.js     subtitles + end card
  web/core/director.js    time → shot → apply → render → composite
  episodes/<slug>/episode.js
```

## HyperFrames export (delivery)
`node hf-export.mjs episodes/<slug> [--out ../video/<slug>] [--tts eleven] [--fast]` writes a self-contained
HyperFrames project (no network at render time): `index.html` (root `#main`, 1080×1920, 30 fps),
`lib/engine` (this engine, imports rewritten to relative paths), `lib/episode.js`, `lib/timeline.js`,
`lib/three`, `lib/gsap.min.js`, `assets/audio` (voice.wav + sfx), `assets/fonts`.
The 3D setup is registered as `window.__hf.buildReady.scene3d`; each `hf-seek` calls
`director.drawFrame(t)` with `overlays:false` (captions/end card are HTML clips instead).

## CLI
```
cd engine
node render.mjs episodes/<slug> --stills            # 1 frame per second + contact sheets (fast check, ~1 min)
node render.mjs episodes/<slug> --at 3.2,10.5       # specific frames
node render.mjs episodes/<slug> --from 10 --to 18   # partial video
node render.mjs episodes/<slug>                     # full video -> out/<slug>.mp4
   --tts auto|eleven|espeak   --workers 2   --quality 0.92   --eleven-sfx (use ElevenLabs sound generation)
```
Outputs land in `engine/out/<slug>/` (voice.wav, mix.wav, timeline.json, frames/, stills/).

## episode.js contract
The file must NOT import anything (node reads the data exports; the browser calls the default export).

```js
export const script = [
  { id: 'hook1', say: 'Why is the charger cable', shot: 'hookPhone' },   // shot key = which camera setup
  { id: 'hook2', say: 'never long enough', shot: 'hookPhone' },          // same key = same continuous shot
  { id: 'catch', say: "Let's over-engineer that.", shot: 'catch', pause: 0.3 },  // optional pause override (s)
  ...
];
export const endcard = { at: 'cta' };        // end card starts at this line (texts from brand.json, overridable)
export const tail = 2.2;                     // seconds after the last word
export const sfx = [ { at: 'f1e', word: 3, offset: 0.0, sound: 'thud', gain: -5 }, ... ];
// sounds: pop pop2 whoosh swish thud crash clank ding spark boing riser tick motor blast zip trip powerup powerdown hum
export const sfxPrompts = { blast: ['jet engine roaring past', 2] };   // optional ElevenLabs SFX overrides

export default function build(api) {
  const { THREE, world, Character, POSES, mixPose, addPose, walkPose, idleBreath, props: P, anim: A, cam: C, brand } = api;
  const giz = new Character();               // the main character
  const gizSet = P.group(giz.root);
  const room = new THREE.Group(); ...         // build every location as its own Group ("set")
  return {
    sets: [room, town, gizSet],               // all sets; director shows only those listed by the active shot
    shots: {
      hookPhone: {
        preset: 'indoor',                    // sunset | day | indoor | dusk | night
        presetOverrides: { exposure: 1.2 },  // optional
        set: [room, gizSet],
        shadowSize: 4,                       // half-size of the sun shadow frustum (smaller = crisper)
        blur: 2,                             // optional motion blur sub-frames for fast shots
        apply: (c) => {                      // called EVERY frame – must be a pure function of time
          // c.t local seconds, c.u 0..1 progress, c.dur, c.T absolute
          // c.at(id, wordIdx) local time a line/word starts, c.end(id), c.since(id, wordIdx)
          ...pose objects/characters...
          return { pos, look, fov, dof: 0..1, maxblur, up, roll, shadowCenter, shadowSize };
        },
      },
    },
  };
}
```

### Rules for `apply`
* Reset every object the shot touches (visibility, scale, position) – frames are rendered out of order
  by several workers.
* Sync animation to words with `c.at(lineId, wordIndex)`, never to hard-coded seconds (voice timing changes).
* Entrances: `s = A.pop(c.t, tAppear)` → `obj.scale.setScalar(Math.max(0.001, s))`.
* Camera: `C.move(c.u, from, to, 'inOutSine')`, `C.orbit(c.u, {...})`, add `C.shake(cam, c.t, tImpact)` on impacts.
* DOF: `dof: 0.4–1.0` for close-ups only.

### Character
```js
giz.pose('idle' | POSES.x | mixPose(a, b, u) | addPose(a, offsets) | walkPose(phase) | idleBreath(t, base));
giz.place(x, y, z, yawDeg, pitchDeg, rollDeg);   // faces +Z at yaw 0, pitch +90 = face-plant forward
giz.expression('neutral|happy|grin|angry|determined|sad|shock|smug', blink0to1);
giz.setGoggles(0..1);                            // 0 on forehead, 1 snapped over the eyes (signature move)
giz.worldOf('rHand', [0, -0.08, 0]);             // world position of a joint (to attach props)
```
Joint angles are degrees; limb X rotation negative = forward swing; elbows/knees bend with negative/positive X.
Poses: idle tpose handsHips thinking pointUp cheer shrug reach sit lieBack facepalm goggleGrab carry fall.

### Props (P.*)
`box, cyl, sphere, group, at, mat, emissive, ground, texMat, tileTex, brickTex, noiseTex, plankTex, tree, hedge,
wheel, cable, growCable(points).userData.grow(u), puff().userData.update(t), sparks(), streaks(), house({...})
.userData.setLit(u), phone().userData.setScreen(fn), batteryScreen(pct, charging), sign(text,{...}), beam()`.

## Performance
~0.35–0.6 s per frame with 2 workers on 4 CPU cores (GTAO + bloom + DOF at 1080×1920).
A 60 s video (1800 frames) ≈ 15–25 min. Always check `--stills` first.
