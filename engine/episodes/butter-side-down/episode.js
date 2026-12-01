// EPISODE 3: "Butter Side Down" – why toast always lands butter side down, and three fixes.
// Science (R.A.J. Matthews, Eur. J. Phys. 16 (1995) 172, Ig Nobel 1996): toast tipping off a table
// edge picks up a roughly fixed spin rate; from a ~0.75 m table it only has time for ~half a turn.
// Fall time grows with the square root of height, so 4x the height = 2x the time = a full turn
// (~3 m table). The flywheel and the parachute are cartoon hypotheticals.
// Runtime rule: 60–65 s. This file must not import anything.

export const script = [
  { id: 'h1', say: 'Your toast always lands butter side down.', shot: 'hook' },
  { id: 'h2', say: "That's not bad luck.", shot: 'hook2' },
  { id: 'h3', say: "That's physics.", shot: 'ghost', pause: 0.3 },

  { id: 'p1', say: 'When toast slides off the edge, gravity tips it over and starts it spinning.', shot: 'tip' },
  { id: 'p2', say: "From a normal table, there's only time for half a turn.", shot: 'half' },
  { id: 'p3', say: 'Butter down. Every single time.', shot: 'montage', pause: 0.3 },
  { id: 'catch', say: "Let's over-engineer that.", shot: 'catch', pause: 0.3 },

  { id: 'a1', say: 'Fix one: a toast parachute.', shot: 'chute' },
  { id: 'a2', say: 'It falls slower,', shot: 'chuteFall' },
  { id: 'a3', say: 'so it has even longer to spin.', shot: 'chuteFall' },
  { id: 'a4', say: 'Butter down. Again.', shot: 'chuteFail', pause: 0.3 },

  { id: 'b1', say: 'Fix two: a flywheel inside the toast,', shot: 'fly' },
  { id: 'b2', say: 'spinning at ten thousand RPM.', shot: 'fly' },
  { id: 'b3', say: 'Spinning things resist tipping.', shot: 'flyTip' },
  { id: 'b4', say: 'It lands flat. Butter up!', shot: 'flyLand', pause: 0.2 },
  { id: 'b5', say: 'Then you take a bite.', shot: 'bite' },
  { id: 'b6', say: 'Crunchy.', shot: 'bite', pause: 0.4 },

  { id: 'c1', say: 'Fine. Fix the table instead.', shot: 'table' },
  { id: 'c2', say: 'The spin is fixed. It just needs more time to fall.', shot: 'math' },
  { id: 'c3', say: 'Four times the height gives twice the time.', shot: 'math' },
  { id: 'c4', say: 'One full turn needs a table about three metres tall.', shot: 'build' },
  { id: 'c5', say: 'Plus a ladder. Plus a very tall chair.', shot: 'ladder', pause: 0.2 },
  { id: 'c6', say: 'Slide. Spin.', shot: 'bigDrop' },
  { id: 'c7', say: 'Butter side up!', shot: 'win' },
  { id: 'c8', say: 'Science works.', shot: 'win', pause: 0.4 },

  { id: 'd1', say: 'Of course, you are now three metres up too.', shot: 'wobble' },
  { id: 'd2', say: 'And you spin a lot slower than toast.', shot: 'gizFall', pause: 0.2 },
  { id: 'd3', say: 'Gizmo side down.', shot: 'gizDown', pause: 0.6 },
  { id: 'cta', say: 'Which fix would you use?', shot: 'outro' },
];

export const endcard = { at: 'cta' };
export const tail = 1.7;

export const sfx = [
  { at: 'h1', word: 1, sound: 'swish', gain: -14 },
  { at: 'h1', word: 6, sound: 'thud', gain: -6 },
  { at: 'h1', word: 6, offset: 0.03, sound: 'pop2', gain: -12 },
  { at: 'h3', sound: 'riser', gain: -16 },
  { at: 'h3', word: 1, sound: 'tick', gain: -10 },
  { at: 'p1', word: 7, sound: 'whoosh', gain: -14 },
  { at: 'p2', word: 8, sound: 'thud', gain: -10 },
  { at: 'p3', word: 0, sound: 'thud', gain: -8 },
  { at: 'p3', word: 2, sound: 'thud', gain: -8 },
  { at: 'p3', word: 4, sound: 'thud', gain: -6 },
  { at: 'catch', word: 1, sound: 'clank', gain: -8 },
  { at: 'catch', word: 1, offset: 0.05, sound: 'pop', gain: -10 },
  { at: 'a1', word: 3, sound: 'pop', gain: -8 },
  { at: 'a2', word: 1, sound: 'whoosh', gain: -12 },
  { at: 'a4', word: 0, sound: 'thud', gain: -7 },
  { at: 'a4', word: 1, sound: 'swish', gain: -14 },
  { at: 'b1', word: 3, sound: 'clank', gain: -9 },
  { at: 'b1', word: 3, offset: 0.2, sound: 'powerup', gain: -12 },
  { at: 'b2', word: 0, sound: 'hum', gain: -14 },
  { at: 'b3', word: 0, sound: 'swish', gain: -13 },
  { at: 'b4', word: 1, sound: 'thud', gain: -9 },
  { at: 'b4', word: 3, sound: 'ding', gain: -10 },
  { at: 'b5', word: 4, sound: 'clank', gain: -4 },
  { at: 'b5', word: 4, offset: 0.03, sound: 'spark', gain: -10 },
  { at: 'c1', word: 1, sound: 'pop2', gain: -12 },
  { at: 'c3', word: 0, sound: 'tick', gain: -10 },
  { at: 'c3', word: 3, sound: 'tick', gain: -10 },
  { at: 'c4', word: 3, sound: 'motor', gain: -10 },
  { at: 'c4', word: 3, offset: 0.1, sound: 'riser', gain: -14 },
  { at: 'c4', word: 9, sound: 'clank', gain: -9 },
  { at: 'c5', word: 2, sound: 'pop', gain: -9 },
  { at: 'c5', word: 7, sound: 'pop2', gain: -9 },
  { at: 'c6', word: 0, sound: 'swish', gain: -12 },
  { at: 'c6', word: 1, sound: 'whoosh', gain: -9 },
  { at: 'c7', word: 0, sound: 'thud', gain: -8 },
  { at: 'c7', word: 2, sound: 'ding', gain: -6 },
  { at: 'd1', word: 4, sound: 'boing', gain: -14 },
  { at: 'd2', word: 0, sound: 'whoosh', gain: -8 },
  { at: 'd3', sound: 'crash', gain: -4 },
  { at: 'cta', sound: 'pop', gain: -8 },
];

export default function build({ THREE, world, Character, mixPose, addPose, walkPose, idleBreath, props: P, anim: A, cam: C }) {
  const { box, cyl, sphere, group, at, mat, emissive, ground, texMat } = P;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const PI = Math.PI;
  const G = 9.81;

  // ================= TOAST (one model, reused everywhere for continuity) =================
  const TW = 0.22, TT = 0.032; // width/depth ~22 cm (props exaggerated like the references), thickness
  const breadShape = (s = 1) => {
    const w = TW * s, h = TW * s;
    const sh = new THREE.Shape();
    sh.moveTo(-w / 2, -h / 2);
    sh.lineTo(w / 2, -h / 2);
    sh.lineTo(w / 2, h * 0.18);
    sh.bezierCurveTo(w * 0.62, h * 0.55, w * 0.25, h * 0.6, 0, h * 0.55);
    sh.bezierCurveTo(-w * 0.25, h * 0.6, -w * 0.62, h * 0.55, -w / 2, h * 0.18);
    sh.lineTo(-w / 2, -h / 2);
    return sh;
  };
  const slab = (s, depth, bevel = 0.006) => {
    const g = new THREE.ExtrudeGeometry(breadShape(s), { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 16 });
    g.translate(0, -TW * 0.03, -depth / 2);
    g.rotateX(-PI / 2); // lie flat: shape in XZ, thickness along Y
    return g;
  };
  const crumbMat = mat('#e0a95c', { roughness: 0.9 });
  const crustMat = mat('#8f4f1f', { roughness: 0.85 });
  const butterMat = mat('#ffd84a', { roughness: 0.3 });
  const toastGeo = slab(1, TT - 0.012);
  const butterGeo = slab(0.78, 0.004, 0.003);
  /** toast group: centre = pivot, butter on +Y */
  const makeToast = (ghost = false) => {
    const g = new THREE.Group();
    const mats = ghost
      ? [new THREE.MeshStandardMaterial({ color: '#e0a95c', transparent: true, opacity: 0.28, depthWrite: false }), new THREE.MeshStandardMaterial({ color: '#8f4f1f', transparent: true, opacity: 0.28, depthWrite: false })]
      : [crumbMat, crustMat];
    const body = new THREE.Mesh(toastGeo, mats);
    const butter = new THREE.Mesh(butterGeo, ghost ? new THREE.MeshStandardMaterial({ color: '#ffd84a', transparent: true, opacity: 0.4, depthWrite: false }) : butterMat);
    butter.position.y = TT / 2 - 0.002;
    g.add(body, butter);
    if (!ghost) g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    g.userData.butter = butter;
    return g;
  };
  // split toast + flywheel for the exploded view (fix 2)
  const halfGeo = slab(1, (TT - 0.012) / 2, 0.004);
  const makeFlywheel = () => {
    const g = new THREE.Group();
    const steel = mat('#c9d1da', { metalness: 0.9, roughness: 0.22 });
    const disc = cyl(0.075, 0.075, 0.012, steel, 40);
    const hub = cyl(0.018, 0.018, 0.02, mat('#2b2f36', { metalness: 0.6, roughness: 0.4 }), 16);
    const rimR = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.006, 8, 40), steel); rimR.rotation.x = PI / 2;
    const mark = box(0.05, 0.014, 0.012, '#ff7a1a', 0.002); mark.position.x = 0.04;
    const spin = new THREE.Group(); spin.add(disc, rimR, mark);
    g.add(spin, hub);
    g.userData.spin = spin;
    g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    return g;
  };

  // ---- toast physics: tip at the edge, then free fall with a constant spin rate ----
  const OMEGA = PI / Math.sqrt((2 * 0.78) / G); // spin rate that gives exactly half a turn from a 0.78 m table
  /**
   * tau = physical seconds since the toast's centre passed the table edge (negative = still sliding).
   * h = table top height, edge = x of the edge, vx = slide speed, mode: 'free' | 'chute' | 'fly'.
   * returns {x, y, rz, landed, tLand}
   */
  const toastSim = (tau, { h = 0.78, edge = 0.7, vx = 0.55, mode = 'free', vChute = 0.55 } = {}) => {
    const y0 = h + TT / 2;
    if (tau < 0) return { x: edge + vx * tau, y: y0, rz: 0, landed: false, tLand: 0 };
    let tLand, y, rz;
    if (mode === 'chute') {
      // drag: quick approach to a slow terminal speed (canopy opens after 0.12 s)
      const ta = 0.12;
      const fallA = 0.5 * G * ta * ta;
      tLand = ta + (h - fallA) / vChute;
      y = tau < ta ? y0 - 0.5 * G * tau * tau : y0 - fallA - vChute * (tau - ta);
      rz = -OMEGA * 0.9 * Math.min(tau, tLand);
    } else {
      tLand = Math.sqrt((2 * h) / G);
      y = y0 - 0.5 * G * tau * tau;
      rz = mode === 'fly' ? -0.12 * Math.sin(Math.min(tau, tLand) * 9) * Math.exp(-tau * 2) : -OMEGA * Math.min(tau, tLand);
    }
    const xs = mode === 'chute' ? 0.35 : 1;
    if (tau < tLand) return { x: edge + vx * xs * tau, y, rz, landed: false, tLand };
    // landed: settle flat on the nearest face (quick rock), slide a little and stop
    const k = tau - tLand;
    const rzL = mode === 'fly' ? 0 : (mode === 'chute' ? -OMEGA * 0.9 * tLand : -OMEGA * tLand);
    const target = -Math.round(-rzL / PI) * PI;
    const settle = A.ease.outCubic(A.seg(k, 0, 0.12));
    const slide = (1 - Math.exp(-k * 9)) * 0.06;
    return { x: edge + vx * xs * tLand + slide, y: TT / 2 + Math.abs(A.wobble(k, 0, { amp: 0.012, freq: 7, damp: 14 })), rz: A.lerp(rzL, target, settle), landed: true, tLand, k, butterDown: Math.abs(Math.round(-rzL / PI)) % 2 === 1 };
  };
  const poseToast = (tst, s, base = V(0, 0, 0)) => {
    tst.position.set(base.x + s.x, base.y + s.y, base.z);
    tst.rotation.set(0, 0, s.rz);
  };

  // ================= CHARACTER =================
  const giz = new Character();
  const gizSet = group(giz.root);

  // ================= TABLE (same model in kitchen + lab; legs telescope for fix 3) =================
  const makeTable = (clay = false) => {
    const g = new THREE.Group();
    const wood = clay ? mat('#eef1f6', { roughness: 0.8 }) : texMat(P.plankTex('#a0683c', [1, 1]), { roughness: 0.55 });
    const legW = clay ? mat('#dfe4ec', { roughness: 0.8 }) : mat('#7a4a26', { roughness: 0.6 });
    const steel = mat('#c4ccd5', { metalness: 0.85, roughness: 0.25 });
    const top = box(1.4, 0.05, 0.9, wood, 0.012);
    const topG = new THREE.Group(); topG.add(top); top.position.y = -0.025;
    const legs = [], tubes = [];
    for (const [x, z] of [[-0.62, -0.37], [0.62, -0.37], [-0.62, 0.37], [0.62, 0.37]]) {
      const l = box(0.07, 0.55, 0.07, legW, 0.01); l.position.set(x, -0.05 - 0.275, z); topG.add(l); legs.push(l);
      const t = cyl(0.026, 0.026, 1, steel, 12); t.position.set(x, 0, z); g.add(t); tubes.push(t);
    }
    g.add(topG);
    g.userData.setHeight = (hh) => {
      topG.position.y = hh;
      const tubeLen = Math.max(0.02, hh - 0.6 + 0.04);
      tubes.forEach((t) => { t.scale.y = tubeLen; t.position.y = tubeLen / 2; });
    };
    g.userData.setHeight(0.78);
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    return g;
  };

  // ================= KITCHEN =================
  const kitchen = new THREE.Group();
  const wallMat = mat('#f1e6d4', { roughness: 0.95 });
  kitchen.add(ground(16, texMat(P.tileTex('#e9e4dc', '#cfc7bb', 8, [6, 6]), { roughness: 0.45 })));
  const bw = box(9, 4.6, 0.12, wallMat, 0); at(bw, 0, 2.3, -2.4); kitchen.add(bw);
  const lw = box(0.12, 4.6, 7, wallMat, 0); at(lw, -3.6, 2.3, 0.9); kitchen.add(lw);
  // tiled splash-back + counter + cabinets along the back wall
  const splash = box(4.2, 0.7, 0.03, texMat(P.tileTex('#7fb8c9', '#e8f1f4', 6, [6, 1])), 0); at(splash, -1.2, 1.3, -2.33); kitchen.add(splash);
  const counter = box(4.2, 0.9, 0.65, '#ffffff', 0.02); at(counter, -1.2, 0.45, -2.02); kitchen.add(counter);
  const ctop = box(4.26, 0.05, 0.7, mat('#3a3d44', { roughness: 0.35 }), 0.01); at(ctop, -1.2, 0.92, -2.02); kitchen.add(ctop);
  for (let i = 0; i < 5; i++) { const h = box(0.18, 0.025, 0.03, '#9aa3ad', 0.005); at(h, -3.0 + i * 0.85, 0.75, -1.68); kitchen.add(h); }
  const upper = box(3.2, 0.75, 0.38, '#ffffff', 0.02); at(upper, -1.6, 2.35, -2.18); kitchen.add(upper);
  // fridge
  const fridge = box(0.85, 2.0, 0.7, mat('#e6ebf0', { roughness: 0.3, metalness: 0.2 }), 0.04); at(fridge, 1.5, 1.0, -2.0); kitchen.add(fridge);
  const fh = box(0.03, 0.6, 0.04, '#9aa3ad', 0.01); at(fh, 1.18, 1.3, -1.63); kitchen.add(fh);
  // toaster + kettle on the counter
  const toaster = box(0.34, 0.22, 0.2, mat('#d63c2f', { roughness: 0.3, metalness: 0.2 }), 0.04); at(toaster, -0.6, 1.06, -2.0); kitchen.add(toaster);
  const kettle = cyl(0.1, 0.12, 0.24, mat('#e8eef4', { metalness: 0.7, roughness: 0.2 }), 20); at(kettle, -1.4, 1.07, -2.0); kitchen.add(kettle);
  // window with daylight sky
  const skyC = document.createElement('canvas'); skyC.width = 64; skyC.height = 64;
  { const x = skyC.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#8fc6ef'); g.addColorStop(1, '#e8f4fb'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }
  const skyTex = new THREE.CanvasTexture(skyC); skyTex.colorSpace = THREE.SRGBColorSpace;
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshBasicMaterial({ map: skyTex })); at(win, -3.53, 2.0, -0.4, PI / 2); kitchen.add(win);
  const winF = box(0.06, 1.34, 1.54, '#ffffff', 0.01); at(winF, -3.56, 2.0, -0.4); kitchen.add(winF);
  // the table + plate + mug
  const table = makeTable(false); kitchen.add(table);
  const plate = cyl(0.17, 0.13, 0.025, '#ffffff', 32); kitchen.add(plate);
  const mug = cyl(0.06, 0.055, 0.12, '#2f6fd6', 20); kitchen.add(mug);
  const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 8, 16), mat('#2f6fd6')); kitchen.add(mugHandle);
  const chairLow = new THREE.Group();
  { const s = box(0.45, 0.05, 0.45, '#7a4a26', 0.01); s.position.y = 0.47; chairLow.add(s); const bk = box(0.45, 0.5, 0.05, '#7a4a26', 0.01); bk.position.set(0, 0.75, -0.2); chairLow.add(bk); for (const [x, z] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) { const l = box(0.04, 0.45, 0.04, '#5e3a1e', 0.005); l.position.set(x, 0.225, z); chairLow.add(l); } }
  chairLow.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  at(chairLow, -0.3, 0, -0.85); kitchen.add(chairLow);
  // tall chair on steel stilts + ladder (fix 3)
  const tallChair = new THREE.Group();
  const SEAT = 2.35;
  { const steel = mat('#c4ccd5', { metalness: 0.85, roughness: 0.25 });
    const s = box(0.5, 0.06, 0.5, '#d63c2f', 0.015); s.position.y = SEAT; tallChair.add(s);
    const bk = box(0.5, 0.5, 0.05, '#d63c2f', 0.015); bk.position.set(0, SEAT + 0.28, -0.23); tallChair.add(bk);
    for (const [x, z] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) { const l = cyl(0.022, 0.03, SEAT, steel, 10); l.position.set(x * 1.25, SEAT / 2, z * 1.25); tallChair.add(l); }
    for (const y of [0.6, 1.4]) { const r = box(0.6, 0.03, 0.03, steel, 0.005); r.position.set(0, y, 0.28); tallChair.add(r); const r2 = r.clone(); r2.position.z = -0.28; tallChair.add(r2); } }
  tallChair.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  kitchen.add(tallChair);
  const ladder = new THREE.Group();
  { const alu = mat('#d9dee4', { metalness: 0.7, roughness: 0.3 });
    for (const x of [-0.2, 0.2]) { const r = box(0.05, 2.6, 0.06, alu, 0.01); r.position.set(x, 1.3, 0); ladder.add(r); }
    for (let i = 0; i < 8; i++) { const r = cyl(0.018, 0.018, 0.4, alu, 8); r.rotation.z = PI / 2; r.position.set(0, 0.25 + i * 0.3, 0); ladder.add(r); } }
  ladder.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  kitchen.add(ladder);

  // toasts in the kitchen
  const toast = makeToast(); kitchen.add(toast);
  const toastB = makeToast(); kitchen.add(toastB);
  const toastC = makeToast(); kitchen.add(toastC);
  const splats = [0, 1, 2].map((i) => {
    const s = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), mat('#ffd84a', { roughness: 0.25 }));
    s.rotation.x = -PI / 2; s.scale.set(1.2, 0.8, 1); s.receiveShadow = true; kitchen.add(s); return s;
  });
  // parachute (fix 1): canopy + 4 lines, origin = attachment point on the toast
  const chute = new THREE.Group();
  { const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 8, 0, PI * 2, 0, PI / 2.4), new THREE.MeshStandardMaterial({ color: '#e8402f', roughness: 0.7, side: THREE.DoubleSide }));
    canopy.position.y = 0.32; canopy.scale.y = 0.6; chute.add(canopy);
    const stripe = new THREE.Mesh(new THREE.SphereGeometry(0.262, 16, 8, -0.3, 0.6, 0, PI / 2.4), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7, side: THREE.DoubleSide }));
    stripe.position.y = 0.32; stripe.scale.y = 0.6; chute.add(stripe);
    for (const [x, z] of [[0.2, 0.2], [-0.2, 0.2], [0.2, -0.2], [-0.2, -0.2]]) chute.add(P.cable([[0, 0, 0], [x, 0.33, z]], 0.003, '#f4f4f4'));
    chute.userData.canopy = canopy; chute.userData.stripe = stripe; }
  kitchen.add(chute);
  const flyK = makeFlywheel(); kitchen.add(flyK); // visible through the bite in the toast
  const dust = P.puff(14, '#e6ddd0', 0.25, 5); kitchen.add(dust);
  const crumbs = P.sparks(14, '#c98a42', 3); kitchen.add(crumbs);
  const teethSpark = P.sparks(12, '#fff1a8', 6); kitchen.add(teethSpark);

  // ================= LAB (blueprint studio for the physics explanations) =================
  const lab = new THREE.Group();
  lab.position.set(60, 0, 0);
  const gridC = document.createElement('canvas'); gridC.width = 512; gridC.height = 512;
  { const x = gridC.getContext('2d'); x.fillStyle = '#16233f'; x.fillRect(0, 0, 512, 512); x.strokeStyle = 'rgba(140,190,255,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 512; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(512, i); x.stroke(); } x.strokeStyle = 'rgba(140,190,255,0.15)'; x.lineWidth = 1; for (let i = 0; i <= 512; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(512, i); x.stroke(); } }
  const gridTex = new THREE.CanvasTexture(gridC); gridTex.wrapS = gridTex.wrapT = THREE.RepeatWrapping; gridTex.repeat.set(10, 10); gridTex.colorSpace = THREE.SRGBColorSpace;
  lab.add(ground(40, new THREE.MeshStandardMaterial({ map: gridTex, roughness: 0.8 })));
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshStandardMaterial({ map: gridTex.clone(), roughness: 1, color: '#9fb4dc' }));
  backdrop.material.map.repeat.set(10, 5); at(backdrop, 0, 10, -4); lab.add(backdrop);
  const labTable = makeTable(true); lab.add(labTable);
  const labTable2 = makeTable(true); lab.add(labTable2);
  const labToast = makeToast(); lab.add(labToast);
  const labToast2 = makeToast(); lab.add(labToast2);
  const ghosts = Array.from({ length: 12 }, () => { const g = makeToast(true); lab.add(g); return g; });
  const ghosts2 = Array.from({ length: 12 }, () => { const g = makeToast(true); lab.add(g); return g; });
  const kGhosts = Array.from({ length: 8 }, () => { const g = makeToast(true); kitchen.add(g); return g; });
  // gravity arrow + pivot marker + rotation dial + height rulers
  const arrow = new THREE.Group();
  { const m = emissive('#ff4b3e', 1.2); const shaft = cyl(0.012, 0.012, 0.28, m, 10); shaft.position.y = -0.14; const head = cyl(0, 0.035, 0.07, m, 12); head.rotation.x = PI; head.position.y = -0.31; arrow.add(shaft, head); }
  lab.add(arrow);
  const pivot = sphere(0.014, emissive('#ffd21f', 1.2)); lab.add(pivot);
  const dialR = 0.16;
  const dialRing = new THREE.Mesh(new THREE.TorusGeometry(dialR, 0.004, 6, 64), new THREE.MeshBasicMaterial({ color: '#5c7fb8' }));
  const circlePts = (n, turns = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = PI / 2 - (i / n) * PI * 2 * turns; return [Math.cos(a) * dialR, Math.sin(a) * dialR, 0]; });
  const dialArc = P.growCable(circlePts(96), 0.011, '#58e1ff'); dialArc.material = emissive('#58e1ff', 1.4);
  const dialNeedle = box(0.006, dialR, 0.004, emissive('#ffffff', 1), 0); dialNeedle.geometry.translate(0, dialR / 2, 0);
  const dialToast = makeToast(); dialToast.scale.setScalar(0.35);
  const dial = group(dialRing, dialArc, dialNeedle, dialToast); lab.add(dial);
  const dial2 = dial.clone(true); lab.add(dial2);
  dial2.children[1].material = dialArc.material; dial2.children[1].geometry = dialArc.geometry.clone();
  const dialArc2 = dial2.children[1];
  const growArc = (m, u) => { const total = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor((total * A.clamp(u)) / 6) * 6); };
  const rulerTex = (h) => { const c = document.createElement('canvas'); c.width = 16; c.height = 256; const x = c.getContext('2d'); const n = Math.round(h * 10); for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#ff7a1a'; x.fillRect(0, (i / n) * 256, 16, 256 / n + 1); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1, 0.04), new THREE.MeshStandardMaterial({ map: rulerTex(0.78) })); lab.add(ruler);
  const ruler2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1, 0.04), new THREE.MeshStandardMaterial({ map: rulerTex(3.12) })); lab.add(ruler2);
  // exploded flywheel view
  const halfTop = new THREE.Mesh(halfGeo, [crumbMat, crustMat]);
  const halfBot = new THREE.Mesh(halfGeo, [crumbMat, crustMat]);
  const halfButter = new THREE.Mesh(butterGeo, butterMat);
  const fly = makeFlywheel();
  const exploded = group(halfTop, halfBot, halfButter, fly); lab.add(exploded);
  const labSpark = P.streaks(14, 0.25, '#9fe8ff', 4); lab.add(labSpark);

  const sets = [kitchen, lab, gizSet];

  // ================= helpers =================
  const TOP = 0.78, EDGE = 0.7;
  const resetKitchen = () => {
    table.userData.setHeight(TOP);
    plate.position.set(0.05, TOP + 0.013, 0); plate.visible = true;
    mug.position.set(-0.35, TOP + 0.06, 0.1); mugHandle.position.set(-0.28, TOP + 0.07, 0.1);
    [toast, toastB, toastC].forEach((t) => { t.visible = false; t.scale.setScalar(1); t.rotation.set(0, 0, 0); });
    splats.forEach((s) => (s.visible = false));
    kGhosts.forEach((g) => (g.visible = false));
    chute.visible = false; chute.scale.setScalar(1); chute.rotation.set(0, 0, 0);
    tallChair.rotation.set(0, 0, 0); tallChair.scale.setScalar(1); ladder.scale.setScalar(1);
    flyK.visible = false; tallChair.visible = false; ladder.visible = false; chairLow.visible = true;
    dust.userData.update(-1); crumbs.userData.update(-1); teethSpark.userData.update(-1);
    giz.root.visible = true; giz.root.scale.setScalar(1); giz.setGoggles(0); giz.expression('neutral');
  };
  const resetLab = () => {
    labTable.userData.setHeight(TOP); labTable.position.set(0, 0, 0); labTable.visible = true;
    labTable2.visible = false; labToast2.visible = false; ruler2.visible = false; dial2.visible = false;
    labToast.visible = true; labToast.scale.setScalar(1);
    ghosts.forEach((g) => (g.visible = false)); ghosts2.forEach((g) => (g.visible = false));
    arrow.visible = false; pivot.visible = false; dial.visible = false; ruler.visible = false; exploded.visible = false;
    labSpark.visible = false; dial.scale.setScalar(1); dial2.scale.setScalar(1);
  };
  /** stroboscopic ghost trail (every dt physical seconds up to tau) */
  const trail = (list, simOpts, tau, dt, base, parent) => {
    list.forEach((g, k) => {
      const tk = k * dt;
      const s = toastSim(tk, simOpts);
      g.visible = tk <= tau && tk <= s.tLand + 0.001 && tk >= 0;
      if (g.visible) poseToast(g, s, base);
    });
  };
  const standAtTable = (pose = 'idle', expr = 'neutral', x = -0.3, z = -0.75, yaw = 0) => {
    giz.pose(pose); giz.place(x, 0, z, yaw); giz.expression(expr);
  };
  const sitHigh = (extra = {}, expr = 'happy') => {
    giz.pose(mixPose('sit', { ...POSE_SIT_ARMS, ...extra }, 1));
    giz.place(0.15, SEAT - 0.5, -0.85, 0); giz.expression(expr);
  };
  const POSE_SIT_ARMS = { y: -0.45, lHip: [-90, 0, 4], rHip: [-90, 0, -4], lKnee: [90, 0, 0], rKnee: [90, 0, 0], lShoulder: [-45, 0, 12], rShoulder: [-45, 0, -12], lElbow: [-30, 0, 0], rElbow: [-30, 0, 0] };
  const placeTallSet = () => {
    tallChair.visible = true; tallChair.position.set(0.15, 0, -0.85); chairLow.visible = false;
  };
  const LAB = { skyTop: '#0e1830', skyMid: '#16233f', skyBottom: '#1b2b4d', fog: '#16233f', fogNear: 18, fogFar: 60, hemiSky: '#cfe0ff', hemiGround: '#24324f', hemiI: 1.6, sunI: 2.2, sun: '#ffffff', sunDir: [-0.3, 0.9, 0.5], exposure: 1.05, bloom: true, bloomStrength: 0.35, bloomThreshold: 0.85 };
  const K = (def) => ({ preset: 'indoor', presetOverrides: {}, set: [kitchen, gizSet], shadowSize: 3, ...def });
  const L = (def) => ({ preset: 'indoor', presetOverrides: LAB, interior: true, set: [lab], shadowSize: 3, ...def });
  const V0 = V(0, 0, 0); // lab-local origin (lab group sits at x=60)
  const lv = (x, y, z) => V(60 + x, y, z);

  const shots = {};

  // HOOK: slow-motion close-up – toast slides off the edge, tumbles, lands butter down (splat)
  shots.hook = K({
    blur: 2,
    apply: (c) => {
      resetKitchen();
      standAtTable(mixPose('idle', { lShoulder: [-50, 0, 20], lElbow: [-40, 0, 0] }, 1), 'neutral');
      const rate = 0.3; // slow-mo
      const tLand = Math.sqrt((2 * TOP) / G);
      const tLeave = Math.max(0.35, c.at('h1', 6) - tLand / rate);
      const tau = (c.t - tLeave) * rate;
      const s = toastSim(Math.max(tau, -0.4), { h: TOP, edge: EDGE });
      toast.visible = true; poseToast(toast, s);
      if (s.landed) { splats[0].visible = true; splats[0].position.set(s.x, 0.002, 0); }
      const follow = A.tween(c.t, tLeave, tLeave + tLand / rate, 'inOutSine');
      const cam = { pos: V(1.25, A.lerp(0.95, 0.35, follow), 1.05), look: V(A.lerp(0.72, 0.88, follow), A.lerp(0.8, 0.08, follow), 0), fov: 36 };
      return { ...C.shake(cam, c.t, tLeave + tLand / rate, 0.015), dof: 0.5, focus: cam.pos.distanceTo(toast.position) };
    },
  });
  // HOOK 2: Gizmo crouches and lifts the toast – butter smeared on the floor
  shots.hook2 = K({
    apply: (c) => {
      resetKitchen();
      const s = toastSim(5, { h: TOP, edge: EDGE });
      splats[0].visible = true; splats[0].position.set(s.x, 0.002, 0);
      const lift = A.tween(c.t, 0.25, 0.9, 'outCubic');
      giz.pose(mixPose('idle', { y: -0.42, spine: [35, 0, 0], head: [25, 0, 0], lHip: [-80, 0, 6], rHip: [-60, 0, -6], lKnee: [110, 0, 0], rKnee: [120, 0, 0], lShoulder: [-70 - lift * 30, 0, 10], lElbow: [-20, 0, 0] }, 1));
      giz.place(s.x, 0, -0.62, 0); giz.expression('sad');
      toast.visible = true;
      const hand = giz.worldOf('lHand', [0, -0.08, 0]);
      const pos = V(s.x, TT / 2, 0).lerp(hand, lift);
      toast.position.copy(pos); toast.rotation.set(0, 0, A.lerp(-PI, -PI * 0.62, lift));
      return { ...C.move(c.u, { pos: [s.x + 0.45, 1.05, 2.3], look: [s.x, 0.65, -0.2], fov: 40 }, { pos: [s.x + 0.4, 1.0, 2.1], look: [s.x, 0.62, -0.2], fov: 38 }), dof: 0.25 };
    },
  });
  // "That's physics": cut to the blueprint lab, ghost trail of the same fall
  const labFall = (c, { tLeave, rate, h = TOP, list = ghosts, showDial = true, dialPos = [1.25, 1.05, 0.25] }) => {
    const tau = (c.t - tLeave) * rate;
    const s = toastSim(Math.max(tau, -0.5), { h, edge: EDGE });
    labToast.visible = true; poseToast(labToast, s, V0);
    trail(list, { h, edge: EDGE }, tau, 0.05, V0);
    if (showDial) {
      dial.visible = true; dial.position.copy(V(...dialPos));
      const turn = -s.rz / (PI * 2);
      growArc(dialArc, turn); dialNeedle.rotation.z = s.rz; dialToast.rotation.z = s.rz;
    }
    return s;
  };
  shots.ghost = L({
    apply: (c) => {
      resetLab();
      ruler.visible = true; ruler.scale.y = TOP; ruler.position.copy(V(EDGE + 0.55, TOP / 2, -0.3));
      labFall(c, { tLeave: 0.1, rate: 0.55, dialPos: [1.2, 1.05, 0.2] });
      return { ...C.move(c.u, { pos: lv(0.75, 0.75, 3.0), look: lv(0.75, 0.6, 0), fov: 40 }, { pos: lv(0.8, 0.7, 2.7), look: lv(0.8, 0.58, 0), fov: 38 }) };
    },
  });
  // tipping: gravity arrow at the centre of mass, pivot glowing at the edge, slow-motion
  shots.tip = L({
    apply: (c) => {
      resetLab();
      const tLeave = c.at('p1', 5);
      const rate = 0.18;
      const tau = (c.t - tLeave) * rate;
      const s = toastSim(Math.max(tau, -0.35 * 0.55 / 0.55), { h: TOP, edge: EDGE, vx: 0.25 });
      labToast.visible = true; poseToast(labToast, s, V0);
      arrow.visible = c.t > c.at('p1', 7) - 0.1; arrow.scale.setScalar(Math.max(0.001, A.pop(c.t, c.at('p1', 7) - 0.1)));
      arrow.position.copy(labToast.position);
      pivot.visible = c.t > tLeave - 0.3; pivot.position.copy(V(EDGE, TOP, 0.12));
      pivot.scale.setScalar(1 + 0.15 * Math.sin(c.t * 12));
      dial.visible = c.t > c.at('p1', 11) - 0.2; dial.position.copy(V(EDGE + 0.38, TOP + 0.28, 0.2));
      growArc(dialArc, -s.rz / (PI * 2)); dialNeedle.rotation.z = s.rz; dialToast.rotation.z = s.rz;
      const k = A.ease.inOutSine(c.u);
      return { pos: lv(EDGE + 0.25 - 0.1 * k, TOP + 0.1, 1.75 - 0.25 * k), look: lv(EDGE + 0.1, TOP - 0.05, 0), fov: 36, dof: 0.2 };
    },
  });
  // half a turn from a normal table: full ghost trail, ruler, dial ends at 180°
  shots.half = L({
    apply: (c) => {
      resetLab();
      ruler.visible = true; ruler.scale.y = TOP; ruler.position.copy(V(EDGE + 0.6, TOP / 2, -0.25));
      const tLand = Math.sqrt((2 * TOP) / G), rate = 0.4;
      const tLeave = Math.max(0.1, c.at('p2', 8) - tLand / rate);
      labFall(c, { tLeave, rate, dialPos: [1.2, 1.05, 0.2] });
      return { ...C.move(c.u, { pos: lv(0.8, 0.75, 2.9), look: lv(0.8, 0.55, 0), fov: 40 }, { pos: lv(0.85, 0.7, 2.6), look: lv(0.85, 0.52, 0), fov: 38 }) };
    },
  });
  // montage: three toasts, three splats – rhythm on "Butter. Down. Every. Single. Time."
  shots.montage = K({
    apply: (c) => {
      resetKitchen();
      standAtTable('handsHips', 'angry', -0.3, -0.75);
      const hits = [c.at('p3', 0), c.at('p3', 2), c.at('p3', 4)];
      [toast, toastB, toastC].forEach((t, i) => {
        const tLand = Math.sqrt((2 * TOP) / G);
        const tau = c.t - (hits[i] - tLand);
        const z = [-0.15, 0.15, 0.0][i];
        if (tau < -0.3) return;
        const s = toastSim(tau, { h: TOP, edge: EDGE });
        t.visible = true; poseToast(t, s, V(0, 0, z)); t.rotation.y = [0.2, -0.3, 0.1][i];
        if (s.landed) { splats[i].visible = true; splats[i].position.set(s.x, 0.002 + i * 0.0005, z); }
      });
      return { ...C.move(c.u, { pos: [2.1, 1.4, 1.7], look: [1.0, 0.15, 0], fov: 38 }, { pos: [1.95, 1.25, 1.55], look: [1.0, 0.12, 0], fov: 36 }) };
    },
  });
  // catchphrase: goggles snap down
  shots.catch = K({
    shadowSize: 2,
    apply: (c) => {
      resetKitchen();
      const snap = c.at('catch', 1);
      giz.pose(c.t > snap - 0.35 && c.t < snap + 0.15 ? 'goggleGrab' : mixPose('handsHips', 'idle', 0.2));
      giz.place(0.3, 0, 0.3, 0); giz.expression(c.t < snap ? 'determined' : 'smug');
      giz.setGoggles(A.ease.outBounce(A.seg(c.t, snap, snap + 0.28)));
      const head = giz.worldOf('head', [0, 0.15, 0]);
      const k = A.ease.inOutSine(c.u);
      return { pos: V(head.x + 0.15, head.y + 0.05, head.z + 1.25 - 0.25 * k), look: head, fov: 32, dof: 0.8 };
    },
  });
  // FIX 1: parachute pops onto the toast
  shots.chute = K({
    apply: (c) => {
      resetKitchen();
      standAtTable(mixPose('idle', { lShoulder: [-55, 0, 25], lElbow: [-50, 0, 0], head: [20, 0, 0] }, 1), 'grin', -0.45, -0.75);
      toast.visible = true; toast.position.set(0.45, TOP + TT / 2, 0); toast.rotation.set(0, 0, 0);
      const s = A.pop(c.t, c.at('a1', 3) - 0.05);
      chute.visible = s > 0; chute.scale.setScalar(Math.max(0.001, s) * 0.8); chute.position.copy(toast.position).add(V(0, 0.01, 0));
      return { ...C.move(c.u, { pos: [1.2, 1.15, 1.3], look: [0.4, 0.95, 0], fov: 38 }, { pos: [1.05, 1.08, 1.15], look: [0.4, 0.93, 0], fov: 36 }), dof: 0.3 };
    },
  });
  // falls slowly, keeps spinning under the canopy
  shots.chuteFall = K({
    apply: (c) => {
      resetKitchen();
      standAtTable('handsHips', 'happy', -0.1, -0.75);
      const tLeave = c.at('a2', 0) - 0.15;
      const tau = c.t - tLeave;
      const s = toastSim(tau, { h: TOP, edge: EDGE, mode: 'chute', vx: 0.45 });
      toast.visible = true; poseToast(toast, s);
      chute.visible = true;
      const open = A.ease.outBack(A.seg(tau, 0.02, 0.3));
      chute.scale.set(0.8 * (0.4 + 0.6 * open), 0.8, 0.8 * (0.4 + 0.6 * open));
      chute.position.set(toast.position.x, toast.position.y + 0.01, 0);
      chute.rotation.z = Math.sin(c.t * 3) * 0.08;
      kGhosts.forEach((g, k) => { const tk = k * 0.16; const sg = toastSim(tk, { h: TOP, edge: EDGE, mode: 'chute', vx: 0.45 }); g.visible = tk <= tau && tk <= sg.tLand; if (g.visible) poseToast(g, sg); });
      const cam = C.move(c.u, { pos: [1.9, 0.75, 2.0], look: [0.95, 0.55, 0], fov: 40 }, { pos: [1.7, 0.55, 1.8], look: [0.95, 0.35, 0], fov: 38 });
      return { ...cam, shadowCenter: V(0.9, 0.3, 0) };
    },
  });
  // lands butter down, canopy collapses over it
  shots.chuteFail = K({
    apply: (c) => {
      resetKitchen();
      const sl = toastSim(10, { h: TOP, edge: EDGE, mode: 'chute', vx: 0.45 });
      const tHit = c.at('a4', 0) + 0.05;
      const k = Math.max(0, c.t - tHit);
      toast.visible = true;
      if (c.t < tHit) { poseToast(toast, { ...sl, y: TT / 2 + (tHit - c.t) * 0.55, rz: sl.rz + (tHit - c.t) * 6 }); }
      else poseToast(toast, sl);
      splats[0].visible = c.t > tHit; splats[0].position.set(sl.x, 0.002, 0);
      chute.visible = true;
      const flop = A.ease.outCubic(A.seg(k, 0.05, 0.6));
      chute.position.set(toast.position.x + flop * 0.12, toast.position.y + 0.01 - flop * 0.05, 0);
      chute.scale.set(0.8, 0.8 * (1 - flop * 0.85), 0.8);
      chute.rotation.z = -flop * 0.9;
      giz.pose(c.t > c.at('a4', 2) - 0.2 ? 'facepalm' : 'idle'); giz.place(-0.4, 0, -0.9, 30); giz.expression('sad');
      return { ...C.move(c.u, { pos: [sl.x + 0.8, 0.75, 1.6], look: [sl.x - 0.3, 0.45, -0.3], fov: 42 }, { pos: [sl.x + 0.7, 0.65, 1.45], look: [sl.x - 0.3, 0.4, -0.3], fov: 40 }) };
    },
  });
  // FIX 2: exploded view in the lab – toast splits, flywheel slots in and spins up
  shots.fly = L({
    blur: 2,
    angle: (c, cam) => C.orbit(c.u, { center: V(60, 1.0, 0), radius: [0.95, 0.8, 1.0][c.sub % 3], height: [0.15, 0.55, 0.3][c.sub % 3], a0: [-40, 60, 10][c.sub % 3], a1: [-25, 40, -10][c.sub % 3], fov: 34 }),
    apply: (c) => {
      resetLab();
      labTable.visible = false; labToast.visible = false;
      exploded.visible = true; exploded.position.copy(V(0, 1.0, 0));
      const tIn = c.at('b1', 3) - 0.1;
      const split = A.tween(c.t, 0.05, 0.45, 'outCubic') * (1 - A.tween(c.t, c.at('b2', 0) - 0.15, c.at('b2', 0) + 0.25, 'inOutCubic'));
      const hh = (TT - 0.012) / 4;
      halfBot.position.y = -hh - split * 0.12; halfTop.position.y = hh + split * 0.12;
      halfButter.position.y = halfTop.position.y + hh + 0.004;
      const flyIn = A.tween(c.t, tIn, tIn + 0.45, 'outBack');
      fly.position.set(A.lerp(0.6, 0, flyIn), 0, 0);
      fly.visible = c.t > tIn - 0.05;
      const spinT = Math.max(0, c.t - c.at('b2', 0));
      fly.userData.spin.rotation.y = -(spinT * spinT * 25 + spinT * 4);
      halfTop.material = [crumbMat, crustMat];
      const ghostAlpha = 1 - A.tween(c.t, c.at('b2', 0), c.at('b2', 0) + 0.4) * 0.7;
      [halfTop, halfButter].forEach((m) => { m.visible = ghostAlpha > 0.4; });
      labSpark.visible = spinT > 0.4; labSpark.position.copy(V(0, 1.0, 0)); labSpark.rotation.x = PI / 2; labSpark.userData.update(c.t, 4, 0.3);
      const cam = C.orbit(c.u, { center: lv(0, 1.0, 0), radius: 0.9, height: 0.4, a0: 25, a1: -15, r1: 0.8, h1: 0.3, fov: 34 });
      return { ...cam, dof: 0.4 };
    },
  });
  // flywheel toast leaves the edge and stays flat (ghost trail = all level)
  shots.flyTip = K({
    blur: 2,
    apply: (c) => {
      resetKitchen();
      standAtTable(mixPose('idle', { lShoulder: [-50, 0, 20], lElbow: [-40, 0, 0] }, 1), 'determined');
      const rate = 0.45, tLand = Math.sqrt((2 * TOP) / G);
      const tLeave = Math.max(0.15, c.at('b3', 3) - 0.1);
      const tau = (c.t - tLeave) * rate;
      const s = toastSim(Math.max(tau, -0.4), { h: TOP, edge: EDGE, mode: 'fly' });
      toast.visible = true; poseToast(toast, s);
      kGhosts.forEach((g, k) => { const tk = k * 0.06; const sg = toastSim(tk, { h: TOP, edge: EDGE, mode: 'fly' }); g.visible = tk <= tau && tk <= tLand; if (g.visible) poseToast(g, sg); });
      return { ...C.move(c.u, { pos: [1.3, 0.8, 2.3], look: [0.95, 0.45, 0], fov: 40 }, { pos: [1.25, 0.7, 2.05], look: [0.95, 0.4, 0], fov: 38 }) };
    },
  });
  // lands flat, butter up – Gizmo cheers
  shots.flyLand = K({
    apply: (c) => {
      resetKitchen();
      const tHit = c.at('b4', 1);
      const s = toastSim(Math.sqrt((2 * TOP) / G) + Math.max(0, c.t - tHit), { h: TOP, edge: EDGE, mode: 'fly' });
      toast.visible = true; poseToast(toast, c.t < tHit ? { ...s, y: TT / 2 + Math.min(0.5, (tHit - c.t) * 2.5) } : s);
      const cheer = c.t > c.at('b4', 3) - 0.15;
      giz.pose(cheer ? 'cheer' : 'idle'); giz.place(0.45, 0, -0.75, -20); giz.expression(cheer ? 'happy' : 'neutral');
      dust.userData.update(c.t - tHit, 0.6); dust.position.set(s.x, 0.02, 0); dust.scale.setScalar(0.4);
      return { ...C.move(c.u, { pos: [s.x + 0.7, 0.55, 2.4], look: [s.x - 0.3, 0.7, -0.4], fov: 44 }, { pos: [s.x + 0.6, 0.5, 2.2], look: [s.x - 0.3, 0.72, -0.4], fov: 42 }) };
    },
  });
  // bite: clank on steel, sparks, flywheel visible in the bitten toast
  shots.bite = K({
    shadowSize: 2,
    apply: (c) => {
      resetKitchen();
      const tBite = c.at('b5', 4);
      const ouch = c.t > tBite + 0.05;
      giz.pose(mixPose('idle', ouch
        ? { rShoulder: [-120, 30, -10], rElbow: [-110, 0, 0], lShoulder: [-60, 0, 20], lElbow: [-70, 0, 0], head: [-8, 0, 6] }
        : { lShoulder: [-75, 0, 25], lElbow: [-95, 0, 0], head: [5, 0, 0] }, 1));
      giz.place(0.3, 0, 0.4, 0); giz.expression(ouch ? 'shock' : 'grin');
      const mouth = giz.worldOf('head', [0, 0.06, 0.2]);
      toast.visible = true; toast.rotation.set(PI / 2.2, 0, 0.15);
      const near = A.tween(c.t, tBite - 0.4, tBite, 'inCubic');
      toast.position.copy(mouth).add(V(0.02, -0.05 - (ouch ? 0.12 : 0) , A.lerp(0.22, 0.06, ouch ? 0.2 : near)));
      flyK.visible = ouch; flyK.position.copy(toast.position).add(V(0, 0.02, 0.0)); flyK.rotation.copy(toast.rotation);
      flyK.userData.spin.rotation.y = c.t * 40;
      teethSpark.userData.update(c.t - tBite, 0.5); teethSpark.position.copy(mouth); teethSpark.scale.setScalar(0.35);
      crumbs.userData.update(c.t - tBite, 0.6); crumbs.position.copy(mouth); crumbs.scale.setScalar(0.3);
      const head = giz.worldOf('head', [0, 0.1, 0]);
      const cam = { pos: V(head.x + 0.5, head.y + 0.05, head.z + 1.15 - 0.15 * c.u), look: V(head.x + 0.03, head.y - 0.12, head.z + 0.1), fov: 36 };
      return { ...C.shake(cam, c.t, tBite, 0.02), dof: 0.6 };
    },
  });
  // FIX 3 intro: Gizmo stares at the table, thinking
  shots.table = K({
    apply: (c) => {
      resetKitchen();
      giz.pose(c.t > c.at('c1', 4) - 0.2 ? 'pointUp' : 'thinking'); giz.place(-0.95, 0, 0.45, 70); giz.expression(c.t > c.at('c1', 4) ? 'grin' : 'determined');
      toast.visible = true; toast.position.set(0.3, TOP + TT / 2 + 0.03, 0);
      return { ...C.move(c.u, { pos: [1.3, 1.35, 2.9], look: [-0.3, 0.85, 0], fov: 42 }, { pos: [1.1, 1.25, 2.5], look: [-0.3, 0.85, 0], fov: 40 }) };
    },
  });
  // physics: two tables side by side, 0.78 m vs 3.12 m (4x), both fall in slow motion
  shots.math = L({
    apply: (c) => {
      resetLab();
      const H2 = 3.12;
      labTable.position.set(0, 0, 0);
      labTable2.visible = true; labTable2.position.set(1.7, 0, 0); labTable2.userData.setHeight(A.lerp(TOP, H2, A.tween(c.t, 0.15, 0.9, 'outCubic')));
      ruler.visible = true; ruler.scale.y = TOP; ruler.position.copy(V(EDGE + 0.6, TOP / 2, -0.3));
      ruler2.visible = true; ruler2.scale.y = H2; ruler2.position.copy(V(1.7 + EDGE + 0.55, H2 / 2, -0.3));
      const rate = 0.35, tLeave = Math.max(1.0, c.at('c3', 0) - 0.1);
      const tau = (c.t - tLeave) * rate;
      const s1 = toastSim(Math.max(tau, -0.4), { h: TOP, edge: EDGE });
      labToast.visible = true; poseToast(labToast, s1, V0);
      trail(ghosts, { h: TOP, edge: EDGE }, tau, 0.05, V0);
      const H2now = labTable2.children.at(-1).position.y;
      const s2 = toastSim(Math.max(tau, -0.4), { h: H2now, edge: EDGE });
      const base2 = V(1.7, 0, 0);
      labToast2.visible = true; poseToast(labToast2, s2, base2);
      trail(ghosts2, { h: H2now, edge: EDGE }, tau, 0.07, base2);
      dial.visible = true; dial.position.copy(V(0, 1.4, 0.3)); dial.scale.setScalar(1.8); growArc(dialArc, -s1.rz / (PI * 2)); dial.children[2].rotation.z = s1.rz; dial.children[3].rotation.z = s1.rz;
      dial2.visible = true; dial2.position.copy(V(1.7, 3.8, 0.3)); dial2.scale.setScalar(1.8); growArc(dialArc2, -s2.rz / (PI * 2)); dial2.children[2].rotation.z = s2.rz; dial2.children[3].rotation.z = s2.rz;
      return { ...C.move(c.u, { pos: lv(1.2, 1.95, 7.4), look: lv(1.2, 1.85, 0), fov: 48 }, { pos: lv(1.2, 1.9, 7.0), look: lv(1.2, 1.82, 0), fov: 48 }) };
    },
  });
  // build: table legs telescope to 3.12 m, crane up
  shots.build = K({
    shadowSize: 4,
    apply: (c) => {
      resetKitchen();
      const up = A.tween(c.t, c.at('c4', 3), c.end('c4') - 0.1, 'inOutCubic');
      const h = A.lerp(TOP, 3.12, up);
      table.userData.setHeight(h);
      plate.position.y = h + 0.013; mug.position.y = h + 0.06; mugHandle.position.y = h + 0.07;
      toast.visible = true; toast.position.set(0.3, h + TT / 2 + 0.03, 0);
      giz.pose(mixPose('idle', { head: [-35 * up, 0, 0] }, 1)); giz.place(-1.25, 0, 0.7, 60); giz.expression(up > 0.5 ? 'shock' : 'happy');
      return { ...C.move(c.u, { pos: [-0.9, 1.1, 4.6], look: [-0.45, 1.0, 0], fov: 44 }, { pos: [-0.7, 1.6, 5.6], look: [-0.2, 1.75, 0], fov: 48 }), shadowCenter: V(0, 1.5, 0) };
    },
  });
  // ladder + tall chair: Gizmo climbs, sits at breakfast 3 m up
  shots.ladder = K({
    shadowSize: 4,
    apply: (c) => {
      resetKitchen();
      table.userData.setHeight(3.12); plate.position.y = 3.12 + 0.013; mug.position.y = 3.12 + 0.06; mugHandle.position.y = 3.12 + 0.07;
      toast.visible = true; toast.position.set(0.45, 3.12 + TT / 2, 0);
      const tL = c.at('c5', 2), tC = c.at('c5', 7);
      ladder.visible = c.t > tL - 0.05; ladder.scale.setScalar(Math.max(0.001, A.pop(c.t, tL - 0.05))); ladder.position.set(0.15, 0, -1.55); ladder.rotation.set(-0.12, 0, 0);
      placeTallSet(); tallChair.scale.setScalar(Math.max(0.001, A.pop(c.t, tC - 0.1)) || 0.001); tallChair.visible = c.t > tC - 0.1;
      if (c.t < tC) {
        const climb = A.seg(c.t, tL + 0.2, tC + 0.2);
        giz.pose(addPose(walkPose(c.t * 6, { swing: 0.6 }), { lShoulder: [-150, 0, 10], rShoulder: [-150, 0, -10] }));
        giz.place(0.15, A.lerp(0, 1.4, climb), -1.25 - climb * 0.12, 180); giz.expression('determined');
        giz.root.visible = c.t > tL;
      } else sitHigh({}, 'happy');
      return { ...C.move(c.u, { pos: [-3.2, 2.2, 4.6], look: [0, 1.7, -0.4], fov: 46 }, { pos: [-3.0, 2.5, 4.2], look: [0, 1.9, -0.4], fov: 46 }), shadowCenter: V(0, 1.5, 0) };
    },
  });
  const tallScene = () => {
    table.userData.setHeight(3.12); plate.position.y = 3.12 + 0.013; mug.position.y = 3.12 + 0.06; mugHandle.position.y = 3.12 + 0.07;
    placeTallSet(); ladder.visible = true; ladder.position.set(0.15, 0, -1.55); ladder.rotation.set(-0.12, 0, 0);
  };
  // the big drop: slow motion from 3.12 m, full rotation, ghost trail
  shots.bigDrop = K({
    blur: 2, shadowSize: 4,
    apply: (c) => {
      resetKitchen(); tallScene();
      sitHigh({ lShoulder: [-70, 0, 25], lElbow: [-20, 0, 0], head: [25, 0, 0] }, 'determined');
      const H2 = 3.12, rate = 0.75, tLand = Math.sqrt((2 * H2) / G);
      const tLeave = 0.08;
      const tau = (c.t - tLeave) * rate;
      const s = toastSim(Math.max(tau, -0.3), { h: H2, edge: EDGE });
      toast.visible = true; poseToast(toast, s);
      kGhosts.forEach((g, k) => { const tk = k * 0.1; const sg = toastSim(tk, { h: H2, edge: EDGE }); g.visible = tk <= tau && tk <= tLand; if (g.visible) poseToast(g, sg); });
      const follow = A.tween(c.t, tLeave, tLeave + tLand / rate, 'inOutSine');
      return { pos: V(2.0, A.lerp(1.9, 1.5, follow), 4.6), look: V(1.0, A.lerp(1.75, 1.45, follow), 0), fov: 50, shadowCenter: V(1, 1.5, 0) };
    },
  });
  // win: butter side up on the floor, Gizmo cheers 3 m up
  shots.win = K({
    shadowSize: 4,
    apply: (c) => {
      resetKitchen(); tallScene();
      const s = toastSim(3, { h: 3.12, edge: EDGE });
      toast.visible = true; poseToast(toast, s);
      const cheer = c.t > c.at('c7', 1);
      sitHigh(cheer ? { lShoulder: [0, 0, 150], rShoulder: [0, 0, -150] } : {}, cheer ? 'happy' : 'shock');
      if (c.t < c.at('c8', 0) - 0.1) {
        return { ...C.move(A.seg(c.t, 0, c.at('c8', 0)), { pos: [s.x + 0.5, 0.3, 0.8], look: [s.x, 0.02, 0], fov: 36 }, { pos: [s.x + 0.4, 0.25, 0.65], look: [s.x, 0.02, 0], fov: 34 }), dof: 0.5 };
      }
      return { ...C.move(A.seg(c.t, c.at('c8', 0), c.dur), { pos: [2.2, 0.45, 2.8], look: [0.3, 2.3, -0.8], fov: 48 }, { pos: [2.0, 0.45, 2.6], look: [0.3, 2.4, -0.8], fov: 46 }) };
    },
  });
  // wobble: the stilt chair sways
  shots.wobble = K({
    shadowSize: 4,
    apply: (c) => {
      resetKitchen(); tallScene();
      const s = toastSim(3, { h: 3.12, edge: EDGE }); toast.visible = true; poseToast(toast, s);
      const sway = Math.sin(c.t * 5) * A.tween(c.t, 0.2, c.dur, 'inQuad') * 0.12;
      tallChair.rotation.z = sway;
      const flail = c.t > c.at('d1', 4);
      sitHigh(flail ? { lShoulder: [Math.sin(c.t * 14) * 60 - 60, 0, 70], rShoulder: [Math.cos(c.t * 14) * 60 - 60, 0, -70] } : {}, flail ? 'shock' : 'happy');
      giz.root.position.x += Math.sin(sway) * SEAT; giz.root.rotation.z = sway;
      return { ...C.move(c.u, { pos: [-1.7, 1.1, 4.0], look: [0.15, 2.4, -0.85], fov: 42 }, { pos: [-1.5, 1.3, 3.6], look: [0.15, 2.5, -0.85], fov: 40 }), shadowCenter: V(0, 1.5, 0) };
    },
  });
  // Gizmo falls: much bigger body → much slower spin; ends a quarter turn short, face down
  shots.gizFall = K({
    blur: 2, shadowSize: 4,
    apply: (c) => {
      resetKitchen(); tallScene();
      const s = toastSim(3, { h: 3.12, edge: EDGE }); toast.visible = true; poseToast(toast, s);
      tallChair.rotation.z = -0.15 * A.tween(c.t, 0, 0.3);
      const tGo = 0.15, rate = 0.5;
      const tau = Math.max(0, (c.t - tGo) * rate);
      const h0 = SEAT - 0.5;
      const tL = Math.sqrt((2 * h0) / G);
      const ff = Math.min(tau, tL);
      giz.pose('fall');
      const pitch = Math.min(90, (ff / tL) * 90);
      const uu = ff / tL;
      giz.place(A.lerp(0.15, 0.5, uu), Math.max(0.12, h0 - 0.5 * G * ff * ff), A.lerp(-0.62, -0.2, uu), 0, pitch);
      giz.expression('shock');
      return { pos: V(2.9, A.lerp(2.2, 1.0, A.tween(c.t, tGo, tGo + tL / rate)), 4.0), look: V(0.6, A.lerp(2.1, 0.4, A.tween(c.t, tGo, tGo + tL / rate)), -0.4), fov: 42, shadowCenter: V(0.6, 1, 0) };
    },
  });
  // "Gizmo side down": face-plant beside the perfect toast, dust
  shots.gizDown = K({
    shadowSize: 2.5,
    apply: (c) => {
      resetKitchen(); tallScene();
      const s = toastSim(3, { h: 3.12, edge: EDGE }); toast.visible = true; poseToast(toast, s);
      giz.pose(mixPose('fall', { lShoulder: [-170, 0, 40], rShoulder: [-170, 0, -40] }, 0.6));
      giz.place(0.5, 0.12, -0.2, 0, 90); giz.expression('shock');
      dust.userData.update(c.t, 0.9); dust.position.set(0.5, 0.1, 1.2); dust.scale.setScalar(0.5);
      const cam = C.move(c.u, { pos: [1.5, 0.95, 3.6], look: [0.75, 0.2, 1.0], fov: 42 }, { pos: [1.4, 0.85, 3.3], look: [0.75, 0.2, 1.0], fov: 40 });
      return { ...C.shake(cam, c.t, 0, 0.03), dof: 0.3 };
    },
  });
  // outro: wide, tall table, Gizmo flat on the floor, toast proudly butter up
  shots.outro = K({
    noSubcuts: true, shadowSize: 4,
    apply: (c) => {
      resetKitchen(); tallScene();
      const s = toastSim(3, { h: 3.12, edge: EDGE }); toast.visible = true; poseToast(toast, s);
      giz.pose(mixPose('fall', { lShoulder: [-170, 0, 40], rShoulder: [-170, 0, -40] }, 0.6));
      giz.place(0.5, 0.12, -0.2, 0, 90); giz.expression('sad');
      return { ...C.move(c.u, { pos: [-1.6, 1.6, 4.8], look: [0.5, 1.3, -0.2], fov: 48 }, { pos: [-1.9, 1.9, 5.4], look: [0.5, 1.5, -0.2], fov: 50 }), shadowCenter: V(0, 1.5, 0) };
    },
  });

  return { sets, shots };
}
