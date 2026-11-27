// "Gizmo" – the recurring main character (original design, NOT the reference mannequin):
// wooden-doll / mannequin construction (capsule limbs with visible joints, sphere head,
// dot eyes, block brows, simple mouth) like the reference style, but with an own identity:
// orange hoodie with hood + rolled sleeves, oversized yellow safety goggles that snap down
// over the eyes on the catch-phrase, tool belt with wrench, messy red hair, charcoal cargo
// trousers, chunky white/orange sneakers.
//
// Coordinate convention: character faces +Z, its left side is +X.
// Pose angles are degrees. Limb X-rotation: NEGATIVE = swing forward. Knee/elbow positive = bend.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { lerp } from './anim.js';

const D = THREE.MathUtils.DEG2RAD;

export const DEFAULT_LOOK = {
  skin: '#f1c7a5',
  hoodie: '#ff7a1a',
  hoodieDark: '#e2600a',
  trousers: '#3b3f4a',
  shoes: '#f5f5f2',
  shoeAccent: '#ff7a1a',
  hair: '#c4421f',
  goggleFrame: '#ffd21f',
  goggleGlass: '#8fd8ff',
  belt: '#7a4a24',
  metal: '#b9c0c8',
  eye: '#141414',
  brow: '#7a2a14',
  mouth: '#6b1f1f',
};

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...opts });
}

function shadowed(m) {
  m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return m;
}

/** capsule hanging down from its pivot: pivot at y=0, end joint at y=-L */
function limb(L, r, material) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 6, 14), material);
  m.position.y = -L / 2;
  g.add(m);
  return g;
}

export class Character {
  constructor(look = {}) {
    const c = (this.look = { ...DEFAULT_LOOK, ...look });
    const M = (this.mats = {
      skin: mat(c.skin, { roughness: 0.55 }),
      hoodie: mat(c.hoodie, { roughness: 0.8 }),
      hoodieDark: mat(c.hoodieDark, { roughness: 0.85 }),
      trousers: mat(c.trousers, { roughness: 0.85 }),
      shoes: mat(c.shoes, { roughness: 0.5 }),
      shoeAccent: mat(c.shoeAccent),
      hair: mat(c.hair, { roughness: 0.75 }),
      frame: mat(c.goggleFrame, { roughness: 0.35 }),
      glass: new THREE.MeshPhysicalMaterial({ color: c.goggleGlass, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.6, clearcoat: 1 }),
      belt: mat(c.belt, { roughness: 0.7 }),
      metal: mat(c.metal, { metalness: 0.8, roughness: 0.3 }),
      eye: mat(c.eye, { roughness: 0.2 }),
      brow: mat(c.brow, { roughness: 0.8 }),
      mouth: mat(c.mouth, { roughness: 0.6 }),
      tongue: mat('#d9535a'),
      white: mat('#ffffff'),
    });

    const root = (this.root = new THREE.Group());
    root.name = 'Gizmo';
    root.rotation.order = 'YXZ'; // yaw first, then pitch/roll in the character's own frame (falls, lying down)
    const J = (this.j = {});

    // hips / pelvis
    J.hips = new THREE.Group();
    J.hips.position.y = 0.98;
    root.add(J.hips);
    const pelvis = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.2, 0.24, 3, 0.07), M.trousers);
    J.hips.add(pelvis);

    // tool belt
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 8, 28), M.belt);
    belt.rotation.x = Math.PI / 2;
    belt.scale.set(1.0, 0.68, 1);
    belt.position.y = 0.08;
    J.hips.add(belt);
    const buckle = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.055, 0.02, 2, 0.008), M.metal);
    buckle.position.set(0, 0.08, 0.135);
    J.hips.add(buckle);
    const pouch = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.1, 0.06, 2, 0.015), M.belt);
    pouch.position.set(0.19, 0.03, 0.05);
    J.hips.add(pouch);
    // wrench on the right hip
    const wrench = new THREE.Group();
    const wHandle = new THREE.Mesh(new RoundedBoxGeometry(0.025, 0.16, 0.012, 2, 0.005), M.metal);
    const wHead = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.01, 6, 14, Math.PI * 1.5), M.metal);
    wHead.position.y = 0.09;
    wHead.rotation.z = Math.PI * 0.75;
    wrench.add(wHandle, wHead);
    wrench.position.set(-0.2, 0.0, 0.04);
    wrench.rotation.z = 0.25;
    J.hips.add(wrench);

    // spine + chest (hoodie)
    J.spine = new THREE.Group();
    J.spine.position.y = 0.08;
    J.hips.add(J.spine);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.3, 6, 18), M.hoodie);
    torso.scale.set(1.12, 1, 0.78);
    torso.position.y = 0.26;
    J.spine.add(torso);
    // hoodie waistband + front pocket + drawstrings
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 28), M.hoodieDark);
    band.rotation.x = Math.PI / 2;
    band.scale.set(1.1, 0.75, 1);
    band.position.y = 0.06;
    J.spine.add(band);
    const pocket = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.1, 0.03, 2, 0.012), M.hoodieDark);
    pocket.position.set(0, 0.16, 0.135);
    J.spine.add(pocket);
    for (const sx of [-1, 1]) {
      const str = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.12, 6), M.white);
      str.position.set(0.04 * sx, 0.43, 0.15);
      J.spine.add(str);
    }
    // hood bunched behind the neck
    const hood = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.055, 10, 24), M.hoodieDark);
    hood.rotation.x = Math.PI / 2 - 0.35;
    hood.position.set(0, 0.55, -0.04);
    hood.scale.set(1.1, 1.25, 1);
    J.spine.add(hood);

    // neck + head
    J.neck = new THREE.Group();
    J.neck.position.y = 0.56;
    J.spine.add(J.neck);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.12, 12), M.skin);
    neck.position.y = 0.04;
    J.neck.add(neck);
    J.head = new THREE.Group();
    J.head.position.y = 0.1;
    J.neck.add(J.head);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 28, 20), M.skin);
    head.scale.set(1, 1.12, 1.02);
    head.position.y = 0.15;
    J.head.add(head);
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), M.skin);
      ear.scale.set(0.6, 1, 0.8);
      ear.position.set(0.152 * sx, 0.15, 0);
      J.head.add(ear);
    }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 8), M.skin);
    nose.position.set(0, 0.13, 0.158);
    J.head.add(nose);

    // face rig
    this.face = {};
    const F = this.face;
    F.eyes = [];
    F.brows = [];
    for (const sx of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.021, 12, 10), M.eye);
      eye.scale.set(1, 1.25, 0.6);
      eye.position.set(0.055 * sx, 0.18, 0.148);
      J.head.add(eye);
      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 6), M.white);
      glint.position.set(0.008, 0.01, 0.012);
      eye.add(glint);
      F.eyes.push(eye);
      const brow = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.016, 0.016, 2, 0.006), M.brow);
      brow.position.set(0.058 * sx, 0.232, 0.143);
      brow.userData.sx = sx;
      J.head.add(brow);
      F.brows.push(brow);
    }
    // mouth variants
    const mouthGroup = new THREE.Group();
    mouthGroup.position.set(0, 0.085, 0.152);
    J.head.add(mouthGroup);
    F.mouth = {
      smile: new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 6, 16, Math.PI), M.mouth),
      frown: new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.009, 6, 16, Math.PI), M.mouth),
      flat: new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.014, 0.01, 2, 0.006), M.mouth),
      open: new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10), M.mouth),
      grin: new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.mouth),
    };
    F.mouth.smile.rotation.z = Math.PI;
    F.mouth.open.scale.set(1, 1.3, 0.4);
    F.mouth.grin.scale.set(1, 0.8, 0.35);
    F.mouth.grin.rotation.x = 0;
    F.mouth.frown.position.y = -0.02;
    for (const k in F.mouth) mouthGroup.add(F.mouth[k]);

    // messy red hair: cap + tufts (hair line leaves forehead visible for the goggles)
    const hair = new THREE.Group();
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.163, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), M.hair);
    cap.scale.set(1.02, 1.12, 1.05);
    cap.position.y = 0.155;
    cap.rotation.x = -0.32;
    hair.add(cap);
    const tufts = [[0.0, 0.33, 0.05, 0.2, 0], [0.07, 0.32, 0.0, 0.5, -0.5], [-0.08, 0.31, 0.02, -0.3, 0.6], [0.03, 0.3, -0.1, -0.6, 0.2], [-0.05, 0.27, -0.13, -0.9, -0.3], [0.1, 0.27, -0.08, -0.4, -1.0], [-0.11, 0.26, -0.06, -0.2, 1.1], [0.06, 0.33, 0.09, 0.7, -0.2]];
    for (const [x, y, z, rx, rz] of tufts) {
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.11, 8), M.hair);
      t.position.set(x, y, z);
      t.rotation.set(rx, 0, rz);
      hair.add(t);
    }
    J.head.add(hair);

    // goggles: pivot at head centre, rotated up = on forehead, 0 = over the eyes
    const gog = (this.goggles = new THREE.Group());
    gog.position.y = 0.15;
    J.head.add(gog);
    // strap: open arc so it never crosses in front of the lenses
    const strapGeo = new THREE.TorusGeometry(0.165, 0.018, 8, 32, Math.PI * 1.5);
    strapGeo.rotateX(Math.PI / 2);
    strapGeo.rotateY((-3 * Math.PI) / 4);
    const strap = new THREE.Mesh(strapGeo, new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: 0.9 }));
    strap.scale.set(1.0, 1.04, 1);
    strap.position.y = 0.03;
    gog.add(strap);
    for (const sx of [-1, 1]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.016, 10, 24), M.frame);
      rim.position.set(0.058 * sx, 0.03, 0.17);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.04, 20), M.frame);
      cup.rotation.x = Math.PI / 2;
      cup.position.set(0.058 * sx, 0.03, 0.15);
      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.044, 24), M.glass);
      glass.position.set(0.058 * sx, 0.03, 0.172);
      // magnified cartoon eyes on the lens – only visible while the goggles are down
      const lensEye = new THREE.Group();
      const white = new THREE.Mesh(new THREE.CircleGeometry(0.04, 24), M.white);
      const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.019, 18), M.eye);
      pupil.position.set(-0.006 * sx, -0.004, 0.001);
      const shine = new THREE.Mesh(new THREE.CircleGeometry(0.006, 10), M.white);
      shine.position.set(0.004 - 0.006 * sx, 0.004, 0.002);
      lensEye.add(white, pupil, shine);
      lensEye.position.set(0.058 * sx, 0.03, 0.1735);
      (this.lensEyes = this.lensEyes || []).push(lensEye);
      gog.add(cup, rim, glass, lensEye);
    }
    const bridge = new THREE.Mesh(new RoundedBoxGeometry(0.03, 0.022, 0.03, 2, 0.008), M.frame);
    bridge.position.set(0, 0.03, 0.17);
    gog.add(bridge);

    // arms (sleeves pushed up: hoodie upper arm, skin forearm)
    for (const side of ['l', 'r']) {
      const sx = side === 'l' ? 1 : -1;
      const sh = (J[side + 'Shoulder'] = new THREE.Group());
      sh.position.set(0.25 * sx, 0.47, 0);
      J.spine.add(sh);
      const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), M.hoodie);
      sh.add(shoulderBall);
      const up = limb(0.27, 0.062, M.hoodie);
      sh.add(up);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.022, 8, 18), M.hoodieDark);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = -0.27;
      sh.add(cuff);
      const el = (J[side + 'Elbow'] = new THREE.Group());
      el.position.y = -0.29;
      sh.add(el);
      el.add(limb(0.24, 0.048, M.skin));
      const hand = (J[side + 'Hand'] = new THREE.Group());
      hand.position.y = -0.27;
      el.add(hand);
      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 10), M.skin);
      palm.scale.set(0.85, 1.1, 0.7);
      palm.position.y = -0.03;
      hand.add(palm);
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.035, 4, 8), M.skin);
      thumb.position.set(-0.035 * sx * -1, -0.01, 0.035);
      thumb.rotation.x = 0.6;
      hand.add(thumb);
    }

    // legs
    for (const side of ['l', 'r']) {
      const sx = side === 'l' ? 1 : -1;
      const hip = (J[side + 'Hip'] = new THREE.Group());
      hip.position.set(0.1 * sx, -0.05, 0);
      J.hips.add(hip);
      hip.add(limb(0.42, 0.085, M.trousers));
      const pocketS = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.12, 0.1, 2, 0.015), M.trousers);
      pocketS.position.set(0.085 * sx, -0.26, 0.0);
      hip.add(pocketS);
      const kn = (J[side + 'Knee'] = new THREE.Group());
      kn.position.y = -0.43;
      hip.add(kn);
      kn.add(limb(0.41, 0.072, M.trousers));
      const ft = (J[side + 'Foot'] = new THREE.Group());
      ft.position.y = -0.43;
      kn.add(ft);
      const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.1, 0.28, 3, 0.04), M.shoes);
      shoe.position.set(0, -0.025, 0.05);
      const sole = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.035, 0.29, 2, 0.012), M.shoeAccent);
      sole.position.set(0, -0.07, 0.05);
      const stripe = new THREE.Mesh(new RoundedBoxGeometry(0.152, 0.025, 0.12, 2, 0.008), M.shoeAccent);
      stripe.position.set(0, -0.01, 0.03);
      ft.add(shoe, sole, stripe);
    }

    shadowed(root);
    this.pose('idle');
    this.expression('neutral');
    this.setGoggles(0);
  }

  /** 0 = goggles resting on the forehead, 1 = snapped down over the eyes */
  setGoggles(u) {
    if (this.look.noGoggles) { this.goggles.visible = false; for (const e of this.lensEyes) e.visible = false; for (const e of this.face.eyes) e.visible = true; return; }
    this.goggles.rotation.x = lerp(-0.62, 0.0, u);
    const down = u > 0.85;
    for (const e of this.lensEyes) e.visible = down;
    for (const e of this.face.eyes) e.visible = !down;
  }

  /** expressions: neutral, happy, grin, angry (determined), sad, shock, smug */
  expression(name, blink = 0) {
    const F = this.face;
    for (const k in F.mouth) F.mouth[k].visible = false;
    const browAngle = { neutral: 0, happy: -0.12, grin: -0.18, angry: 0.42, determined: 0.35, sad: -0.4, shock: -0.15, smug: 0.15 }[name] ?? 0;
    const browY = { neutral: 0.232, happy: 0.24, grin: 0.245, angry: 0.222, determined: 0.224, sad: 0.236, shock: 0.255, smug: 0.232 }[name] ?? 0.232;
    const mouth = { neutral: 'flat', happy: 'smile', grin: 'grin', angry: 'frown', determined: 'flat', sad: 'frown', shock: 'open', smug: 'smile' }[name] ?? 'flat';
    F.mouth[mouth].visible = true;
    for (const b of F.brows) {
      b.rotation.z = browAngle * -b.userData.sx; // inner end down when angry
      b.position.y = browY;
    }
    const eyeY = name === 'shock' ? 1.45 : 1.25;
    for (const e of F.eyes) e.scale.set(name === 'shock' ? 1.15 : 1, eyeY * (1 - blink * 0.9), 0.6);
    if (name === 'smug') F.brows[1].rotation.z += 0.3;
  }

  /** apply a pose: object of joint -> [x,y,z] degrees, plus `y` (hip height offset), `pos`, `rot` */
  pose(p) {
    if (typeof p === 'string') p = POSES[p];
    const J = this.j;
    for (const k of JOINTS) {
      const a = p[k] || [0, 0, 0];
      J[k].rotation.set(a[0] * D, a[1] * D, a[2] * D);
    }
    J.hips.position.y = 0.98 + (p.y || 0);
    J.hips.position.z = p.z || 0;
  }

  /** position + yaw (deg) + optional pitch (deg, + = tip forward) and roll (deg) */
  place(x, y, z, yawDeg = 0, pitchDeg = 0, rollDeg = 0) {
    this.root.position.set(x, y, z);
    this.root.rotation.set(pitchDeg * D, yawDeg * D, rollDeg * D);
  }

  /** world position of a joint (after posing) */
  worldOf(joint, offset = [0, 0, 0]) {
    this.root.updateMatrixWorld(true);
    return this.j[joint].localToWorld(new THREE.Vector3(...offset));
  }
}

export const JOINTS = ['hips', 'spine', 'neck', 'head', 'lShoulder', 'lElbow', 'lHand', 'rShoulder', 'rElbow', 'rHand', 'lHip', 'lKnee', 'lFoot', 'rHip', 'rKnee', 'rFoot'];

export const POSES = {
  idle: { lShoulder: [0, 0, 8], rShoulder: [0, 0, -8], lElbow: [-8, 0, 0], rElbow: [-8, 0, 0] },
  tpose: { lShoulder: [0, 0, 85], rShoulder: [0, 0, -85] },
  handsHips: { lShoulder: [10, 0, 35], rShoulder: [10, 0, -35], lElbow: [-95, 0, -20], rElbow: [-95, 0, 20] },
  thinking: { head: [-8, 10, 6], rShoulder: [-30, 0, -15], rElbow: [-125, 25, 0], lShoulder: [-15, 0, 20], lElbow: [-80, -30, 0] },
  pointUp: { rShoulder: [-160, 0, -10], rElbow: [-10, 0, 0], lShoulder: [0, 0, 10], head: [-10, 0, 0] },
  cheer: { lShoulder: [0, 0, 150], rShoulder: [0, 0, -150], lElbow: [0, 0, 20], rElbow: [0, 0, -20], head: [-10, 0, 0] },
  shrug: { lShoulder: [0, 0, 35], rShoulder: [0, 0, -35], lElbow: [-90, 60, 0], rElbow: [-90, -60, 0], head: [0, 0, 8] },
  reach: { rShoulder: [-80, 0, 0], rElbow: [-5, 0, 0], spine: [12, 0, 0], head: [-5, 0, 0] },
  sit: { y: -0.45, lHip: [-90, 0, 4], rHip: [-90, 0, -4], lKnee: [90, 0, 0], rKnee: [90, 0, 0], lShoulder: [-10, 0, 10], rShoulder: [-10, 0, -10] },
  lieBack: { y: 0, lShoulder: [0, 0, 20], rShoulder: [0, 0, -20] }, // rotate root for lying
  facepalm: { rShoulder: [-110, 30, -10], rElbow: [-120, 0, 0], head: [15, 0, 0], spine: [8, 0, 0] },
  goggleGrab: { lShoulder: [-150, 0, 40], rShoulder: [-150, 0, -40], lElbow: [-70, 0, 0], rElbow: [-70, 0, 0] },
  carry: { lShoulder: [-60, 0, 15], rShoulder: [-60, 0, -15], lElbow: [-40, 0, 0], rElbow: [-40, 0, 0] },
  fall: { spine: [30, 0, 0], lShoulder: [-150, 0, 30], rShoulder: [-150, 0, -30], lHip: [30, 0, 0], rHip: [-10, 0, 0], lKnee: [30, 0, 0], rKnee: [50, 0, 0] },
};

/** blend two poses */
export function mixPose(a, b, u) {
  if (typeof a === 'string') a = POSES[a];
  if (typeof b === 'string') b = POSES[b];
  const out = { y: lerp(a.y || 0, b.y || 0, u), z: lerp(a.z || 0, b.z || 0, u) };
  for (const k of JOINTS) {
    const x = a[k] || [0, 0, 0], y = b[k] || [0, 0, 0];
    out[k] = [lerp(x[0], y[0], u), lerp(x[1], y[1], u), lerp(x[2], y[2], u)];
  }
  return out;
}

/** add pose b on top of a (offsets) */
export function addPose(a, b) {
  if (typeof a === 'string') a = POSES[a];
  const out = { ...a, y: (a.y || 0) + (b.y || 0) };
  for (const k of JOINTS) if (b[k]) { const x = a[k] || [0, 0, 0]; out[k] = [x[0] + b[k][0], x[1] + b[k][1], x[2] + b[k][2]]; }
  return out;
}

/** procedural walk cycle. phase in cycles (1 = two steps). speed scales arm/leg swing */
export function walkPose(phase, { swing = 1, bounce = 1 } = {}) {
  const s = Math.sin(phase * Math.PI * 2), c = Math.cos(phase * Math.PI * 2);
  const leg = 26 * swing, arm = 22 * swing;
  const kneeL = Math.max(0, -s) * 45 * swing + 6, kneeR = Math.max(0, s) * 45 * swing + 6;
  return {
    y: -Math.abs(c) * 0.035 * bounce + 0.01,
    spine: [4, s * 4, 0],
    head: [-3, -s * 3, 0],
    lHip: [-s * leg, 0, 0], rHip: [s * leg, 0, 0],
    lKnee: [kneeL, 0, 0], rKnee: [kneeR, 0, 0],
    lFoot: [s * 10, 0, 0], rFoot: [-s * 10, 0, 0],
    lShoulder: [s * arm, 0, 8], rShoulder: [-s * arm, 0, -8],
    lElbow: [-15 - Math.max(0, s) * 15, 0, 0], rElbow: [-15 - Math.max(0, -s) * 15, 0, 0],
  };
}

/** breathing / idle micro motion so the character never freezes (reference: always slightly alive) */
export function idleBreath(t, base = 'idle') {
  const b = Math.sin(t * 2.1) * 1.5;
  return addPose(base, { spine: [b * 0.6, 0, 0], head: [-b * 0.5, Math.sin(t * 0.7) * 3, 0], lShoulder: [0, 0, b * 0.5], rShoulder: [0, 0, -b * 0.5] });
}
