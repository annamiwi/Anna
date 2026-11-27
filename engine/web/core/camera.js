// Camera language measured from the references:
//  * hard cut every ~1.2-3.5 s (avg ≈2.3 s), always on a phrase boundary
//  * inside a shot the camera is NEVER static: slow push-in / pull-out, lateral dolly,
//    or a 10-35° orbit around the subject, eased in-out (sine/cubic), no handheld shake
//  * framing alternates: close-up (face / object, FOV ~30°, shallow DOF) -> medium
//    (full body, FOV ~40°) -> wide/aerial reveal for the escalation (FOV ~45-55°)
//  * on "big reveal" beats: crane up + pull back fast with ease-out (outCubic)
import * as THREE from 'three';
import { ease, lerp, noise1 } from './anim.js';

const V = (a) => (a.isVector3 ? a.clone() : new THREE.Vector3(...a));

/** linear camera move between two poses */
export function move(u, from, to, e = 'inOutSine') {
  const k = ease[e](u);
  return {
    pos: V(from.pos).lerp(V(to.pos), k),
    look: V(from.look).lerp(V(to.look), k),
    fov: lerp(from.fov ?? 40, to.fov ?? from.fov ?? 40, k),
  };
}

/** orbit around `center` from angle a0 to a1 (degrees, 0 = camera on +Z looking back) */
export function orbit(u, { center, radius, height, a0, a1, r1, h1, fov = 40, fov1, lookOffset = [0, 0, 0] }, e = 'inOutSine') {
  const k = ease[e](u);
  const a = THREE.MathUtils.degToRad(lerp(a0, a1, k));
  const r = lerp(radius, r1 ?? radius, k), h = lerp(height, h1 ?? height, k);
  const c = V(center);
  return {
    pos: new THREE.Vector3(c.x + Math.sin(a) * r, c.y + h, c.z + Math.cos(a) * r),
    look: c.clone().add(V(lookOffset)),
    fov: lerp(fov, fov1 ?? fov, k),
  };
}

/** gentle float added to otherwise locked-off shots so frames never feel frozen */
export function drift(cam, t, amt = 0.02) {
  cam.pos.x += noise1(t * 0.35, 1) * amt;
  cam.pos.y += noise1(t * 0.3, 2) * amt * 0.6;
  return cam;
}

/** impact shake for crashes/landings (short, decaying) */
export function shake(cam, t, at, amp = 0.06, dur = 0.45) {
  if (t < at || t > at + dur) return cam;
  const k = 1 - (t - at) / dur;
  cam.pos.x += Math.sin((t - at) * 90) * amp * k;
  cam.pos.y += Math.cos((t - at) * 70) * amp * k * 0.7;
  return cam;
}
