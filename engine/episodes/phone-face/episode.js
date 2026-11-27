// EPISODE 2: "Why does your phone always land on your face when you're scrolling in bed?"
// Format learned from reference D (mosquito): one room, night (warm lamp + cool moonlight),
// short deadpan staccato lines, one setup escalated step by step, callback twist, silent hold.
// Target >= 60 s. This file must not import anything.

export const script = [
  { id: 'h1', say: 'Why does your phone always slip', shot: 'hook' },
  { id: 'h2', say: 'and land right on your face', shot: 'hook' },
  { id: 'h3', say: "when you're scrolling in bed?", shot: 'hook2' },
  { id: 'catch', say: "Let's over-engineer that.", shot: 'catch', pause: 0.35 },

  { id: 'a1', say: 'First, hold it with both hands.', shot: 'hands' },
  { id: 'a2', say: 'Easy.', shot: 'hands', pause: 0.3 },
  { id: 'a3', say: 'Ten minutes later,', shot: 'clock' },
  { id: 'a4', say: 'your arms are shaking.', shot: 'shake' },
  { id: 'a5', say: 'Twenty minutes later…', shot: 'shake', pause: 0.3 },
  { id: 'a6', say: 'Bonk.', shot: 'bonk', pause: 0.45 },

  { id: 'b1', say: 'So, clamp a lamp arm to the headboard,', shot: 'arm' },
  { id: 'b2', say: 'and mount the phone on the end.', shot: 'arm' },
  { id: 'b3', say: 'Hands free.', shot: 'relax' },
  { id: 'b4', say: 'Perfect!', shot: 'relax', pause: 0.25 },
  { id: 'b5', say: 'Except now,', shot: 'reach' },
  { id: 'b6', say: "you can't reach the screen.", shot: 'reach', pause: 0.3 },

  { id: 'c1', say: 'Fine. Add a robot finger', shot: 'finger' },
  { id: 'c2', say: 'that scrolls for you.', shot: 'finger' },
  { id: 'c3', say: 'One swipe per second.', shot: 'fast' },
  { id: 'c4', say: 'Five.', shot: 'fast' },
  { id: 'c5', say: 'Twenty.', shot: 'fast', pause: 0.25 },
  { id: 'c6', say: "It's scrolling faster than you can read,", shot: 'screen' },
  { id: 'c7', say: 'and it just liked a photo from twenty nineteen.', shot: 'screen', pause: 0.4 },

  { id: 'd1', say: 'Unplug it.', shot: 'helmet' },
  { id: 'd2', say: 'Wear a padded crash helmet instead.', shot: 'helmet' },
  { id: 'd3', say: 'Now when the phone falls,', shot: 'bounce' },
  { id: 'd4', say: 'it bounces off the helmet,', shot: 'bounce' },
  { id: 'd5', say: 'off the headboard,', shot: 'bounce' },
  { id: 'd6', say: 'and straight under the bed.', shot: 'under' },
  { id: 'd7', say: 'Gone.', shot: 'under', pause: 0.4 },

  { id: 'e1', say: 'Okay.', shot: 'flip' },
  { id: 'e2', say: 'Flip the entire bed upside down,', shot: 'flip' },
  { id: 'e3', say: 'and bolt it to the ceiling.', shot: 'bolts' },
  { id: 'e4', say: 'Now gravity pulls the phone', shot: 'upside' },
  { id: 'e5', say: 'away from your face.', shot: 'upside' },
  { id: 'e6', say: 'Genius.', shot: 'upside', pause: 0.3 },
  { id: 'e7', say: 'Unfortunately,', shot: 'drop' },
  { id: 'e8', say: 'gravity also pulls you.', shot: 'drop', pause: 0.4 },

  { id: 'f1', say: 'So you lie on the floor instead.', shot: 'floor' },
  { id: 'f2', say: 'Phone in hand.', shot: 'floor' },
  { id: 'f3', say: 'Bed above you.', shot: 'floorUp' },
  { id: 'f4', say: 'Finally.', shot: 'peace' },
  { id: 'f5', say: 'Peace.', shot: 'peace', pause: 0.6 },
  { id: 'f6', say: 'Then the bolts give way.', shot: 'creak', pause: 0.3 },
  { id: 'f7', say: 'Good night.', shot: 'squash', pause: 0.7 },
  { id: 'cta', say: 'Which fix would you use?', shot: 'outro' },
];

export const endcard = { at: 'cta' };
export const tail = 2.4;

export const sfx = [
  { at: 'h2', word: 3, sound: 'thud', gain: -8 },
  { at: 'h2', word: 3, offset: 0.05, sound: 'boing', gain: -14 },
  { at: 'catch', word: 1, sound: 'clank', gain: -8 },
  { at: 'catch', word: 1, offset: 0.05, sound: 'pop', gain: -10 },
  { at: 'a3', sound: 'riser', gain: -16 },
  { at: 'a3', word: 1, sound: 'tick', gain: -10 },
  { at: 'a3', word: 2, sound: 'tick', gain: -10 },
  { at: 'a6', sound: 'thud', gain: -4 },
  { at: 'a6', offset: 0.04, sound: 'boing', gain: -10 },
  { at: 'b1', word: 1, sound: 'clank', gain: -9 },
  { at: 'b1', word: 3, sound: 'pop', gain: -11 },
  { at: 'b1', word: 4, sound: 'pop2', gain: -11 },
  { at: 'b2', word: 1, sound: 'clank', gain: -10 },
  { at: 'b4', sound: 'ding', gain: -12 },
  { at: 'c1', word: 3, sound: 'pop', gain: -9 },
  { at: 'c1', word: 3, offset: 0.15, sound: 'motor', gain: -16 },
  { at: 'c3', sound: 'swish', gain: -12 },
  { at: 'c4', sound: 'swish', gain: -10 },
  { at: 'c5', sound: 'zip', gain: -8 },
  { at: 'c7', word: 3, sound: 'ding', gain: -6 },
  { at: 'd1', sound: 'powerdown', gain: -12 },
  { at: 'd2', word: 2, sound: 'pop2', gain: -9 },
  { at: 'd4', word: 1, sound: 'boing', gain: -8 },
  { at: 'd5', word: 1, sound: 'thud', gain: -10 },
  { at: 'd6', word: 1, sound: 'swish', gain: -12 },
  { at: 'e2', word: 1, sound: 'whoosh', gain: -8 },
  { at: 'e2', word: 3, sound: 'riser', gain: -14 },
  { at: 'e3', word: 0, sound: 'clank', gain: -8 },
  { at: 'e3', word: 0, offset: 0.2, sound: 'clank', gain: -10 },
  { at: 'e3', word: 0, offset: 0.4, sound: 'clank', gain: -10 },
  { at: 'e5', word: 0, sound: 'whoosh', gain: -14 },
  { at: 'e5', word: 2, sound: 'thud', gain: -14 },
  { at: 'e8', word: 0, sound: 'whoosh', gain: -8 },
  { at: 'e8', word: 2, sound: 'crash', gain: -6 },
  { at: 'f6', word: 1, sound: 'boing', gain: -14 },
  { at: 'f6', word: 2, sound: 'spark', gain: -10 },
  { at: 'f6', word: 3, sound: 'clank', gain: -9 },
  { at: 'f7', sound: 'whoosh', gain: -8 },
  { at: 'f7', offset: 0.35, sound: 'crash', gain: -3 },
  { at: 'cta', sound: 'pop', gain: -8 },
];

export default function build({ THREE, world, Character, mixPose, addPose, walkPose, idleBreath, props: P, anim: A, cam: C }) {
  const { box, cyl, sphere, group, at, mat, emissive, ground, texMat } = P;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const PI = Math.PI;

  // ================= CHARACTER =================
  const giz = new Character();
  const gizSet = group(giz.root);
  // padded crash helmet (attached to the head joint, toggled per shot)
  const helmet = new THREE.Group();
  const shell = sphere(0.215, mat('#e0332b', { roughness: 0.35 }));
  shell.scale.set(1, 1.05, 1.08);
  shell.geometry = new THREE.SphereGeometry(0.215, 28, 16, 0, PI * 2, 0, PI * 0.58);
  const stripe = new THREE.Mesh(new THREE.SphereGeometry(0.218, 28, 16, -0.25, 0.5, 0, PI * 0.58), mat('#ffffff'));
  stripe.scale.copy(shell.scale);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 10, 32), mat('#2b2b2b', { roughness: 0.9 }));
  rim.rotation.x = PI / 2; rim.position.y = 0.045; rim.scale.set(1.08, 1.12, 1);
  helmet.add(shell, stripe, rim);
  helmet.position.y = 0.17;
  helmet.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  giz.j.head.add(helmet);

  // ================= BEDROOM (night) =================
  const room = new THREE.Group();
  const wallMat = mat('#d3dcf0', { roughness: 0.95 });
  room.add(ground(14, texMat(P.plankTex('#b9824f', [3, 3]), { roughness: 0.7 })));
  const bw = box(6.4, 2.9, 0.12, wallMat, 0); at(bw, 0, 1.45, -2.66); room.add(bw);
  const lw = box(0.12, 2.9, 5.6, wallMat, 0); at(lw, -3.06, 1.45, 0); room.add(lw);
  const rw = box(0.12, 2.9, 5.6, wallMat, 0); at(rw, 3.06, 1.45, 0); room.add(rw);
  const ceiling = box(6.4, 0.1, 5.6, mat('#eef0f6'), 0); at(ceiling, 0, 2.9, 0); room.add(ceiling);
  const rug = box(2.6, 0.02, 2.0, mat('#36508f', { roughness: 1 }), 0.01); at(rug, 0, 0.01, -0.6); room.add(rug);
  for (const [x, z, w, d] of [[0, -2.59, 6.2, 0.03], [-2.99, 0, 0.03, 5.4], [2.99, 0, 0.03, 5.4]]) { const s = box(w, 0.1, d, '#ffffff', 0); at(s, x, 0.05, z); room.add(s); }
  // night window with stars + moon, navy curtains
  const starC = document.createElement('canvas');
  starC.width = 256; starC.height = 256;
  { const x = starC.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0a1230'); g.addColorStop(1, '#1d2d5c'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { const r = A.rand(i * 3) * 1.6 + 0.4; x.globalAlpha = 0.5 + A.rand(i) * 0.5; x.fillRect(A.rand(i * 7) * 256, A.rand(i * 11) * 256, r, r); } x.globalAlpha = 1; x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(190, 60, 22, 0, PI * 2); x.fill(); }
  const starTex = new THREE.CanvasTexture(starC); starTex.colorSpace = THREE.SRGBColorSpace;
  const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshBasicMaterial({ map: starTex }));
  at(winGlass, 1.6, 1.7, -2.58);
  const winFrame = box(1.56, 1.36, 0.08, '#f4f4f4', 0.02); at(winFrame, 1.6, 1.7, -2.62);
  const winBar = box(0.05, 1.2, 0.04, '#f4f4f4', 0); at(winBar, 1.6, 1.7, -2.55);
  const curtL = box(0.4, 2.0, 0.08, mat('#1f2f6b', { roughness: 1 }), 0.03); at(curtL, 0.75, 1.55, -2.5);
  const curtR = box(0.4, 2.0, 0.08, mat('#1f2f6b', { roughness: 1 }), 0.03); at(curtR, 2.45, 1.55, -2.5);
  room.add(winGlass, winFrame, winBar, curtL, curtR);
  // wall clock above the bed (time-lapse device from the references)
  const clock = new THREE.Group();
  const face = cyl(0.25, 0.25, 0.04, '#ffffff', 32); face.rotation.x = PI / 2;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.025, 8, 32), mat('#222'));
  const hh = box(0.03, 0.14, 0.01, '#222', 0); hh.geometry.translate(0, 0.07, 0);
  const mh = box(0.02, 0.21, 0.01, '#c0392b', 0); mh.geometry.translate(0, 0.105, 0);
  hh.position.z = 0.03; mh.position.z = 0.035;
  clock.add(face, ring, hh, mh);
  at(clock, -1.4, 2.25, -2.56);
  room.add(clock);
  // nightstand + lamp with a real warm light
  const stand = box(0.55, 0.55, 0.45, '#2a3f7a', 0.03); at(stand, 1.25, 0.275, -2.25); room.add(stand);
  const lampBase = cyl(0.06, 0.09, 0.3, '#2f3542', 14); at(lampBase, 1.25, 0.7, -2.25);
  const shade = cyl(0.13, 0.19, 0.22, emissive('#ffe2a8', 0.9), 20); at(shade, 1.25, 0.95, -2.25);
  room.add(lampBase, shade);
  const lampLight = new THREE.PointLight('#ffcf8a', 2.2, 4.5, 1.4); lampLight.position.set(1.25, 0.95, -2.15); room.add(lampLight);
  const glass = cyl(0.04, 0.035, 0.12, new THREE.MeshPhysicalMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.5, roughness: 0.05 }), 12); at(glass, 1.4, 0.61, -2.15); room.add(glass);

  // bed (own group: flips to the ceiling and falls)
  const bed = new THREE.Group();
  const frame = box(1.6, 0.3, 2.25, '#6b4a33', 0.04); at(frame, 0, 0.28, 0);
  const legs = [[-0.72, -1.05], [0.72, -1.05], [-0.72, 1.05], [0.72, 1.05]].map(([x, z]) => { const l = box(0.1, 0.15, 0.1, '#4f3423', 0.02); at(l, x, 0.075, z); return l; });
  const mattress = box(1.5, 0.2, 2.15, '#f7f7f4', 0.07); at(mattress, 0, 0.52, 0);
  const duvet = box(1.56, 0.12, 1.35, '#2e4c9c', 0.06); at(duvet, 0, 0.64, 0.4);
  const fold = box(1.58, 0.08, 0.2, '#f7f7f4', 0.04); at(fold, 0, 0.7, -0.28);
  const pillow = box(0.9, 0.16, 0.42, '#ffffff', 0.08); at(pillow, 0, 0.68, -0.82);
  const headboard = box(1.7, 1.2, 0.12, '#6b4a33', 0.05); at(headboard, 0, 0.6, -1.13);
  bed.add(frame, ...legs, mattress, duvet, fold, pillow, headboard);
  // lamp arm (fix 2): clamp on the headboard + articulated metal arm that grows over the face (bed-local)
  const lampArm = new THREE.Group();
  const clamp = box(0.14, 0.14, 0.2, '#2b2b2b', 0.02); at(clamp, 0.55, 1.22, -1.13);
  const armTube = P.growCable([[0.55, 1.28, -1.13], [0.58, 1.75, -1.1], [0.45, 1.95, -0.95], [0.18, 1.85, -0.8], [0.03, 1.68, -0.76]], 0.028, '#c9ced6');
  armTube.material.metalness = 0.7; armTube.material.roughness = 0.3;
  const joints = [[0.58, 1.75, -1.1], [0.45, 1.95, -0.95]].map((p) => { const j = sphere(0.045, '#2b2b2b'); j.position.set(...p); return j; });
  const holder = box(0.11, 0.03, 0.19, '#2b2b2b', 0.01); at(holder, 0, 1.66, -0.75);
  lampArm.add(clamp, armTube, ...joints, holder);
  bed.add(lampArm);
  // robot finger (fix 3): servo on the holder, finger sweeps along the underside of the screen
  const robot = new THREE.Group();
  const servo = box(0.07, 0.06, 0.07, '#f2c230', 0.015);
  const fingerPivot = new THREE.Group();
  const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.08, 4, 8), mat('#cfd6de', { metalness: 0.5, roughness: 0.3 }));
  finger.rotation.z = PI / 2; finger.position.x = -0.06;
  const tip = sphere(0.016, '#ff7a1a'); tip.position.x = -0.11;
  fingerPivot.add(finger, tip);
  fingerPivot.position.y = -0.045;
  robot.add(servo, fingerPivot);
  at(robot, 0.1, 1.62, -0.75);
  bed.add(robot);
  // ceiling bolts (fix 5)
  const bolts = [[-0.72, -1.05], [0.72, -1.05], [-0.72, 1.05], [0.72, 1.05]].map(([x, z]) => {
    const g = new THREE.Group();
    const plate = box(0.2, 0.02, 0.2, '#9aa3ad', 0.005);
    const b = cyl(0.03, 0.03, 0.14, mat('#c0c6cc', { metalness: 0.8, roughness: 0.3 }), 10); b.position.y = -0.06;
    g.add(plate, b);
    g.userData.x = x; g.userData.z = z;
    room.add(g);
    return g;
  });
  const BED0 = V(0, 0, -1.3);
  room.add(bed);

  // phones: one main phone (screen feed)
  const phone = P.phone('#22252d');
  phone.scale.setScalar(1.5); // readable on a phone screen (references exaggerate props)
  room.add(phone);
  const dust = P.puff(14, '#d9cdbd', 0.22, 5); room.add(dust);
  const dustBig = P.puff(20, '#d9cdbd', 0.4, 9); room.add(dustBig);
  const spark = P.sparks(14, '#ffd66b', 4); room.add(spark);

  const sets = [room, gizSet];

  // ================= helpers =================
  const resetRoom = () => {
    bed.position.copy(BED0); bed.rotation.set(0, 0, 0);
    lampArm.visible = false; robot.visible = false; helmet.visible = false;
    bolts.forEach((b) => (b.visible = false));
    dust.userData.update(-1); dustBig.userData.update(-1); spark.userData.update(-1);
    giz.root.visible = true; phone.visible = true; ceiling.visible = true;
    clock.children[2].rotation.z = -0.9; clock.children[3].rotation.z = 0.4;
    giz.setGoggles(0);
  };
  // pose Gizmo lying on his back in the bed (bed-local), then transform by the bed's matrix
  const lieInBed = (extra = {}, expr = 'neutral') => {
    giz.pose(mixPose('idle', { lShoulder: [0, 0, 18], rShoulder: [0, 0, -18], lHip: [0, 0, 3], rHip: [0, 0, -3], ...extra }, 1));
    giz.place(0, 0.77, 1.05, 0, -90);
    toBed(giz.root);
    giz.expression(expr);
  };
  const toBed = (obj) => {
    bed.updateMatrixWorld(true);
    const m = new THREE.Matrix4().compose(obj.position, obj.quaternion, obj.scale).premultiply(bed.matrixWorld);
    m.decompose(obj.position, obj.quaternion, obj.scale);
  };
  const HOLD = { lShoulder: [-100, 0, -14], rShoulder: [-100, 0, 14], lElbow: [-22, -30, 0], rElbow: [-22, 30, 0], head: [-12, 0, 0] };
  /** phone gripped between both hands, screen towards the face (dir = +1 face up / lying on back, -1 face down) */
  const phoneInHands = (dir = 1) => {
    const a = giz.worldOf('lHand', [0, -0.05, 0]), b = giz.worldOf('rHand', [0, -0.05, 0]);
    phone.position.copy(a.add(b).multiplyScalar(0.5)).add(V(0, 0.035 * dir, 0));
    phone.rotation.set(dir > 0 ? PI / 2 : -PI / 2, 0, dir > 0 ? PI : 0);
  };
  const phoneAboveFace = (lift = 0) => { // phone held above the face (bed on floor), screen facing down
    phone.position.set(0, 1.3 + lift, -2.0);
    phone.rotation.set(PI / 2, 0, PI);
  };
  // fake social feed on the phone screen
  const POST = ['#ff9f7a', '#7ac8ff', '#ffd36b', '#9be08a', '#d59bff', '#ff7aa8'];
  const feed = (scroll, liked = 0, year = false) => (x, w, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    const ph = 230;
    const o = scroll % ph;
    const first = Math.floor(scroll / ph);
    for (let i = -1; i < 4; i++) {
      const y = i * ph - o + 40;
      const k = ((first + i) % 6 + 6) % 6;
      x.fillStyle = '#dde3ea'; x.beginPath(); x.arc(30, y + 18, 13, 0, PI * 2); x.fill();
      x.fillRect(52, y + 10, 90, 10);
      x.fillStyle = POST[k]; x.fillRect(10, y + 40, w - 20, 150);
      x.fillStyle = '#e6e9ee'; x.fillRect(12, y + 198, 120, 9);
    }
    x.fillStyle = '#111'; x.fillRect(0, 0, w, 34); x.fillStyle = '#fff'; x.font = '800 20px Inter'; x.fillText('feed', 12, 24);
    if (year) { x.fillStyle = 'rgba(0,0,0,0.6)'; x.fillRect(60, 300, 136, 50); x.fillStyle = '#fff'; x.font = '800 34px Inter'; x.textAlign = 'center'; x.fillText('2019', 128, 338); x.textAlign = 'left'; }
    if (liked > 0) {
      const s = liked * 70;
      x.save(); x.translate(w / 2, 240); x.scale(s / 50, s / 50);
      x.fillStyle = '#ff2d55'; x.beginPath(); x.moveTo(0, 15); x.bezierCurveTo(-50, -20, -25, -55, 0, -30); x.bezierCurveTo(25, -55, 50, -20, 0, 15); x.fill(); x.restore();
    }
  };
  let lastScreen = '';
  const screen = (key, fn) => { if (key !== lastScreen) { phone.userData.setScreen(fn); lastScreen = key; } };
  // scroll position integrated from the narrated speed-ups (px)
  const scrollAt = (c) => {
    const t1 = c.seg('c3').start, t2 = c.seg('c4').start, t3 = c.seg('c5').start;
    const T = c.T;
    let s = 0;
    const seg = (a, b, rate) => { if (T > a) s += (Math.min(T, b) - a) * rate; };
    seg(c.seg('c1').start, t1, 120); seg(t1, t2, 230); seg(t2, t3, 1150); seg(t3, 1e9, 4600);
    return s;
  };
  const NIGHT = { hemiI: 1.7, sunI: 1.5, exposure: 1.12, hemiSky: '#9fb2ea', hemiGround: '#3a4160', sun: '#bccbff', sunDir: [0.45, 0.8, 0.55], bloomStrength: 0.35, bloomThreshold: 0.85 };

  const shots = {};
  const S = (def) => ({ preset: 'night', presetOverrides: NIGHT, set: [room, gizSet], shadowSize: 4, ...def });

  // HOOK: top-down CU – phone slips out of the hands and lands on his face
  shots.hook = S({
    apply: (c) => {
      resetRoom();
      const tDrop = c.at('h2', 1);
      const fall = A.fall(c.t, tDrop, 0.3, { bounce: 0.35 });
      lieInBed({ ...HOLD, lShoulder: [-100 + A.tween(c.t, tDrop - 0.2, tDrop, 'outCubic') * 25, 0, -14 + A.tween(c.t, tDrop - 0.2, tDrop) * 30], rShoulder: [-100 + A.tween(c.t, tDrop - 0.2, tDrop) * 25, 0, 14 - A.tween(c.t, tDrop - 0.2, tDrop) * 30] }, c.t < tDrop + 0.3 ? 'neutral' : 'shock');
      phoneInHands(1);
      if (c.t >= tDrop) { phone.position.set(0, 0.99 + fall, -2.02); phone.rotation.z = PI + A.tween(c.t, tDrop, tDrop + 0.3) * 0.4; }
      screen('h', feed(160));
      const cam = C.move(c.u, { pos: [0.95, 1.75, -1.15], look: [0, 1.0, -1.85], fov: 40 }, { pos: [0.8, 1.65, -1.3], look: [0, 1.0, -1.9], fov: 38 });
      return { ...C.shake(cam, c.t, tDrop + 0.25, 0.02), dof: 0.4 };
    },
  });
  // HOOK 2: side view, phone sitting on his face, he lies there defeated
  shots.hook2 = S({
    apply: (c) => {
      resetRoom();
      lieInBed({ head: [-8, 0, 0] }, 'sad');
      phone.position.set(0, 0.99, -2.02); phone.rotation.set(-PI / 2, 0, 0.3);
      return { ...C.move(c.u, { pos: [1.6, 1.25, -0.6], look: [0, 0.8, -1.9], fov: 40 }, { pos: [1.4, 1.15, -0.9], look: [0, 0.8, -1.95], fov: 38 }), dof: 0.35 };
    },
  });
  // CATCHPHRASE: CU, he lifts the phone off his face, goggles snap down
  shots.catch = S({
    shadowSize: 3,
    apply: (c) => {
      resetRoom();
      const snap = c.at('catch', 1);
      lieInBed({ head: [-20, 0, 0], ...(c.t > snap - 0.4 ? { lShoulder: [-160, 0, 30], rShoulder: [-160, 0, -30], lElbow: [-60, 0, 0], rElbow: [-60, 0, 0] } : {}) }, c.t < snap ? 'determined' : 'smug');
      giz.setGoggles(A.ease.outBounce(A.seg(c.t, snap, snap + 0.28)));
      phone.visible = false;
      const head = giz.worldOf('head', [0, 0.15, 0]);
      const k = A.ease.inOutSine(c.u);
      return { pos: V(head.x + 0.25, head.y + 1.2 - 0.25 * k, head.z + 0.55), look: head, fov: 32, dof: 0.8 };
    },
  });
  // FIX 1: both hands, overhead medium
  shots.hands = S({
    apply: (c) => {
      resetRoom();
      lieInBed(HOLD, c.t > c.at('a2') ? 'smug' : 'happy');
      phoneInHands(1);
      screen('a', feed(400));
      return { ...C.orbit(c.u, { center: [0, 0.9, -1.7], radius: 1.9, height: 1.5, a0: 30, a1: 10, fov: 42 }), dof: 0.2 };
    },
  });
  // CLOCK time-lapse
  shots.clock = S({
    shadowSize: 3,
    apply: (c) => {
      resetRoom();
      const spin = A.tween(c.t, 0, c.dur, 'inOutSine');
      clock.children[3].rotation.z = 0.4 - spin * PI * 2 * 1.0;
      clock.children[2].rotation.z = -0.9 - spin * PI * 2 / 12;
      lieInBed(HOLD);
      return { ...C.move(c.u, { pos: [-1.1, 2.0, -1.2], look: [-1.4, 2.2, -2.56], fov: 34 }, { pos: [-1.2, 2.1, -1.5], look: [-1.4, 2.25, -2.56], fov: 32 }), dof: 0.3 };
    },
  });
  // SHAKE: arms trembling, sinking lower
  shots.shake = S({
    apply: (c) => {
      resetRoom();
      const tired = A.tween(c.T, c.seg('a4').start, c.seg('a5').end, 'inOutSine');
      const tr = Math.sin(c.T * 38) * (4 + tired * 6);
      lieInBed({ ...HOLD, lShoulder: [-100 + tired * 22 + tr, 0, -14], rShoulder: [-100 + tired * 22 - tr, 0, 14], lElbow: [-22 - tired * 40, -30, 0], rElbow: [-22 - tired * 40, 30, 0] }, 'angry');
      phoneInHands(1);
      screen('b', feed(520));
      return { ...C.move(c.u, { pos: [1.5, 1.6, -0.7], look: [0, 0.95, -1.75], fov: 40 }, { pos: [1.35, 1.5, -0.9], look: [0, 0.95, -1.8], fov: 38 }), dof: 0.3 };
    },
  });
  // BONK: phone drops onto the face, CU + shake
  shots.bonk = S({
    shadowSize: 3, blur: 2,
    apply: (c) => {
      resetRoom();
      const fall = A.fall(c.t, 0.0, 0.22, { bounce: 0.4 });
      lieInBed({ lShoulder: [-30, 0, 30], rShoulder: [-30, 0, -30], head: [-10, 0, 0] }, c.t < 0.2 ? 'neutral' : 'shock');
      phone.position.set(0, 0.99 + fall, -2.02); phone.rotation.set(-PI / 2, 0, 0.3);
      const head = giz.worldOf('head', [0, 0.15, 0]);
      return { ...C.shake({ pos: V(head.x + 0.5, head.y + 0.55, head.z + 0.75), look: head, fov: 34 }, c.t, 0.2, 0.04), dof: 0.7 };
    },
  });
  // FIX 2: lamp arm assembles on the headboard (parts pop in on the words)
  const showArm = (c, tA = -1) => {
    lampArm.visible = true;
    const g = tA < 0 ? 1 : A.tween(c.t, tA + 0.15, tA + 1.1, 'inOutSine');
    armTube.userData.grow(g);
    clamp.scale.setScalar(Math.max(0.001, tA < 0 ? 1 : A.pop(c.t, tA, 0.35)));
    joints.forEach((j, i) => j.scale.setScalar(Math.max(0.001, tA < 0 ? 1 : A.pop(c.t, tA + 0.45 + i * 0.25, 0.3))));
    holder.scale.setScalar(Math.max(0.001, tA < 0 ? 1 : A.pop(c.t, tA + 1.0, 0.3)));
  };
  const armPhone = () => { // phone clipped into the holder, screen facing down at his face (bed-local -> world)
    phone.position.set(0, 1.635, -0.75); phone.rotation.set(PI / 2, 0, PI);
    toBed(phone);
  };
  shots.arm = S({
    apply: (c) => {
      resetRoom();
      showArm(c, c.at('b1', 1));
      // second segment reaches over the face: rotate so it ends above the pillow
      lieInBed({ head: [-15, 0, 0], lShoulder: [-20, 0, 25], rShoulder: [-20, 0, -25] }, 'determined');
      giz.setGoggles(1);
      const tP = c.at('b2', 1);
      phone.visible = c.t > tP;
      armPhone(); phone.position.y += (1 - A.ease.outBack(A.seg(c.t, tP, tP + 0.4))) * 0.4;
      screen('c', feed(640));
      return { ...C.orbit(c.u, { center: [0.2, 1.3, -2.0], radius: 2.6, height: 0.5, a0: 70, a1: 48, fov: 44 }), dof: 0.1 };
    },
  });
  shots.relax = S({
    apply: (c) => {
      resetRoom();
      showArm(c);
      armPhone();
      lieInBed({ lShoulder: [-170, 0, 40], rShoulder: [-170, 0, -40], lElbow: [-110, 0, 0], rElbow: [-110, 0, 0], head: [-10, 0, 0], lHip: [0, 0, 8] }, c.t > c.at('b4') ? 'grin' : 'happy');
      screen('d', feed(700));
      return { ...C.move(c.u, { pos: [1.9, 1.6, 0.6], look: [0, 0.8, -1.6], fov: 44 }, { pos: [1.6, 1.5, 0.3], look: [0, 0.8, -1.65], fov: 42 }) };
    },
  });
  // REACH: phone too high, he strains, finger just short of the glass
  shots.reach = S({
    apply: (c) => {
      resetRoom();
      showArm(c);
      armPhone();
      const st = Math.sin(c.T * 14) * 4;
      lieInBed({ rShoulder: [-160 + st, 0, -5], rElbow: [0, 0, 0], lShoulder: [-10, 0, 30], head: [-25, 0, 0], spine: [-6, 0, 0] }, 'angry');
      screen('e', feed(700));
      return { ...C.move(c.u, { pos: [-1.6, 1.25, -1.2], look: [0, 1.3, -2.0], fov: 42 }, { pos: [-1.45, 1.2, -1.35], look: [0, 1.32, -2.0], fov: 40 }), dof: 0.2 };
    },
  });
  // FIX 3: robot finger pops onto the holder and starts swiping
  const fingerAt = (c, rateHz) => {
    robot.visible = true;
    fingerPivot.rotation.y = Math.sin(c.T * PI * 2 * rateHz) * 0.55;
  };
  shots.finger = S({
    shadowSize: 3,
    apply: (c) => {
      resetRoom();
      showArm(c);
      armPhone();
      const tF = c.at('c1', 3);
      fingerAt(c, c.t > c.at('c2') ? 1 : 0);
      robot.scale.setScalar(Math.max(0.001, A.pop(c.t, tF, 0.4)));
      lieInBed({ lShoulder: [-170, 0, 40], rShoulder: [-170, 0, -40], lElbow: [-110, 0, 0], rElbow: [-110, 0, 0], head: [-20, 0, 0] }, 'happy');
      giz.setGoggles(1);
      screen('f' + Math.floor(scrollAt(c) / 8), feed(700 + scrollAt(c)));
      return { ...C.move(c.u, { pos: [0.7, 1.25, -1.45], look: [0.05, 1.6, -2.05], fov: 36 }, { pos: [0.55, 1.28, -1.6], look: [0.05, 1.6, -2.05], fov: 34 }), dof: 0.4 };
    },
  });
  // FAST: swipe rate climbs 1 -> 5 -> 20 Hz, motion blur, wide eyes
  shots.fast = S({
    blur: 3, shadowSize: 3,
    apply: (c) => {
      resetRoom();
      showArm(c);
      armPhone();
      const rate = c.T < c.seg('c4').start ? 1 : c.T < c.seg('c5').start ? 5 : 20;
      fingerAt(c, rate);
      lieInBed({ head: [-25, 0, 0], lShoulder: [-20, 0, 25], rShoulder: [-20, 0, -25] }, rate > 4 ? 'shock' : 'neutral');
      screen('g' + Math.floor(scrollAt(c) / 6), feed(700 + scrollAt(c)));
      const cam = C.move(c.u, { pos: [-0.75, 1.05, -1.3], look: [0, 1.45, -2.05], fov: 40 }, { pos: [-0.6, 1.1, -1.5], look: [0, 1.5, -2.05], fov: 37 });
      return { ...C.shake(cam, c.t, c.at('c5'), 0.015, 1.2), dof: 0.35 };
    },
  });
  // SCREEN CU: feed blur, then the heart pops on a 2019 photo
  shots.screen = S({
    shadowSize: 2, blur: 2, noSubcuts: true,
    apply: (c) => {
      resetRoom();
      showArm(c);
      armPhone();
      const tL = c.at('c7', 3);
      fingerAt(c, c.t < tL - 0.3 ? 20 : 0);
      lieInBed({ head: [-25, 0, 0] }, 'shock');
      const s = c.t < tL - 0.3 ? 700 + scrollAt(c) : 700 + scrollAt({ ...c, T: c.T - (c.t - (tL - 0.3)) });
      const liked = A.ease.outBack(A.seg(c.t, tL, tL + 0.35), 2.5);
      screen('s' + Math.floor(s / 5) + '_' + liked.toFixed(2), feed(s, liked, c.t > tL - 0.3));
      const pPos = phone.position.clone();
      const k = A.ease.inOutSine(c.u);
      return { pos: pPos.clone().add(V(0.04, -0.42 + 0.1 * k, 0.05)), look: pPos, fov: 30, up: [0, 0, -1] };
    },
  });
  // FIX 4: helmet pops onto his head
  shots.helmet = S({
    shadowSize: 3,
    apply: (c) => {
      resetRoom();
      const tH = c.at('d2', 2);
      helmet.visible = c.t >= tH;
      helmet.scale.setScalar(Math.max(0.001, A.pop(c.t, tH, 0.4)));
      helmet.position.y = 0.17 + (1 - A.ease.outBounce(A.seg(c.t, tH, tH + 0.45))) * 0.4;
      lieInBed(HOLD, c.t > tH + 0.3 ? 'smug' : 'neutral');
      phoneInHands(1);
      screen('h2', feed(900));
      const head = giz.worldOf('head', [0, 0.15, 0]);
      return { ...C.move(c.u, { pos: [1.1, 1.45, -1.2], look: head, fov: 38 }, { pos: [0.95, 1.4, -1.35], look: head, fov: 36 }), dof: 0.35 };
    },
  });
  // BOUNCE: pinball path helmet -> headboard -> floor (wide, motion blur)
  const bouncePath = (t) => A.keys(t, [[0, [0, 1.3, -2.0]], [0.32, [0, 1.12, -2.02], 'inQuad'], [0.72, [0.45, 1.3, -2.45], 'outQuad'], [1.05, [0.55, 1.05, -2.42], 'inQuad'], [1.6, [1.05, 0.02, -1.6], 'inQuad']]);
  shots.bounce = S({
    blur: 2,
    apply: (c) => {
      resetRoom();
      helmet.visible = true; helmet.scale.setScalar(1); helmet.position.y = 0.17;
      const tD = c.at('d3', 3);
      const lt = Math.max(0, c.t - tD);
      lieInBed({ lShoulder: [-60, 0, 30], rShoulder: [-60, 0, -30], head: [-10, 0, 0] }, lt > 0.3 ? 'shock' : 'neutral');
      const p = bouncePath(lt);
      phone.position.set(p[0], p[1], p[2]);
      phone.rotation.set(PI / 2 + lt * 7, lt * 3, PI + lt * 5);
      screen('bb', feed(900));
      return C.move(c.u, { pos: [1.9, 1.45, 0.4], look: [0.3, 1.0, -1.9], fov: 46 }, { pos: [2.1, 1.3, 0.0], look: [0.5, 0.8, -1.9], fov: 46 });
    },
  });
  // UNDER: floor-level, phone slides under the bed, screen glow in the dark
  shots.under = S({
    apply: (c) => {
      resetRoom();
      helmet.visible = true; helmet.scale.setScalar(1); helmet.position.y = 0.17;
      lieInBed({ head: [-10, 0, 0] }, 'sad');
      const k = A.tween(c.t, 0, 0.7, 'outCubic');
      phone.position.set(A.lerp(1.05, 0.25, k), 0.03, A.lerp(-1.6, -1.3, k));
      phone.rotation.set(-PI / 2, 0, 0.6 + k * 2.5);
      screen('u', feed(900));
      return { ...C.move(c.u, { pos: [1.7, 0.08, -0.5], look: [0.3, 0.04, -1.35], fov: 42 }, { pos: [1.5, 0.08, -0.7], look: [0.25, 0.04, -1.35], fov: 40 }), dof: 0.25 };
    },
  });
  // FIX 5: the bed flips and rises to the ceiling (wide, low)
  const bedUp = (u) => {
    bed.position.set(BED0.x, A.lerp(0, 2.85, u), BED0.z);
    bed.rotation.set(0, 0, A.lerp(0, PI, u));
  };
  shots.flip = S({
    shadowSize: 6, blur: 2,
    apply: (c) => {
      resetRoom();
      const u = A.tween(c.t, c.at('e2', 1), c.end('e2') + 0.4, 'inOutCubic');
      bedUp(u);
      lieInBed({ lShoulder: [-20, 0, 30], rShoulder: [-20, 0, -30] }, u > 0.2 ? 'shock' : 'determined');
      giz.setGoggles(1);
      phone.visible = false;
      return C.move(c.u, { pos: [2.4, 0.5, 2.4], look: [0, 1.2, -1.3], fov: 56 }, { pos: [2.2, 0.4, 2.2], look: [0, 1.7, -1.3], fov: 58 });
    },
  });
  shots.bolts = S({
    shadowSize: 4,
    apply: (c) => {
      resetRoom();
      bedUp(1);
      lieInBed({ lShoulder: [-20, 0, 30], rShoulder: [-20, 0, -30] }, 'determined');
      bolts.forEach((b, i) => { b.visible = true; b.position.set(BED0.x + b.userData.x, 2.85, BED0.z + b.userData.z); const s = A.pop(c.t, c.at('e3', 0) + i * 0.15, 0.3); b.scale.setScalar(Math.max(0.001, s)); b.rotation.y = A.seg(c.t, c.at('e3', 0) + i * 0.15, c.at('e3', 0) + i * 0.15 + 0.4) * 10; });
      phone.visible = false;
      return { ...C.move(c.u, { pos: [1.9, 2.0, 0.7], look: [0.72, 2.78, -0.25], fov: 40 }, { pos: [1.75, 2.1, 0.55], look: [0.72, 2.8, -0.25], fov: 38 }), dof: 0.2 };
    },
  });
  // UPSIDE: hanging under the ceiling, the dropped phone falls to the floor, away from his face
  const showBolts = () => bolts.forEach((b) => { b.visible = true; b.scale.setScalar(1); b.position.set(BED0.x + b.userData.x, 2.85, BED0.z + b.userData.z); });
  shots.upside = S({
    shadowSize: 5,
    apply: (c) => {
      resetRoom();
      bedUp(1); showBolts();
      const tF = c.at('e5', 0);
      lieInBed({ ...HOLD, lShoulder: [-100 + (c.t > tF ? 40 : 0), 0, -14], rShoulder: [-100 + (c.t > tF ? 40 : 0), 0, 14] }, c.t > c.at('e6') ? 'smug' : 'happy');
      phoneInHands(-1);
      if (c.t >= tF) { const y0 = phone.position.y; phone.position.y = Math.max(0.03, y0 - 0.5 * 9.81 * (c.t - tF) ** 2); phone.rotation.z = (c.t - tF) * 2; }
      screen('up', feed(1000));
      return C.move(c.u, { pos: [2.0, 0.6, 1.0], look: [0, 1.6, -1.6], fov: 54 }, { pos: [1.8, 0.5, 0.8], look: [0, 1.5, -1.6], fov: 54 });
    },
  });
  // DROP: he slides out and face-plants on the rug (dust + shake)
  shots.drop = S({
    shadowSize: 5, blur: 3,
    apply: (c) => {
      resetRoom();
      bedUp(1); showBolts();
      const tD = c.at('e8', 0) - 0.05;
      phone.position.set(0.1, 0.03, -1.5); phone.rotation.set(-PI / 2, 0, 0.8);
      if (c.t < tD) { lieInBed({ lShoulder: [-160, 0, 40], rShoulder: [-160, 0, -40] }, 'shock'); }
      else {
        const y = A.fall(c.t, tD, 1.95, { bounce: 0.12 });
        giz.pose(mixPose('fall', { lShoulder: [-150, 0, 60], rShoulder: [-150, 0, -60] }, 0.6));
        giz.place(0, 0.17 + y, -0.25, 0, -90 + 180 * A.tween(c.t, tD, tD + 0.55, 'inOutCubic') * 0, 180);
        giz.expression(y > 0.1 ? 'shock' : 'sad');
      }
      const tLand = tD + Math.sqrt((2 * 1.95) / 9.81);
      dustBig.position.set(0, 0.1, -1.2); dustBig.userData.update(c.t - tLand, 1.2);
      const cam = C.move(c.u, { pos: [2.2, 1.2, 1.6], look: [0, 1.2, -1.3], fov: 56 }, { pos: [2.0, 0.9, 1.4], look: [0, 0.6, -1.3], fov: 56 });
      return C.shake(cam, c.t, tLand, 0.08, 0.6);
    },
  });
  // FLOOR: lying on the floor under the ceiling bed, phone in hand
  const onFloor = (extra = {}, expr = 'neutral') => {
    giz.pose(mixPose('idle', { lShoulder: [0, 0, 18], rShoulder: [0, 0, -18], ...extra }, 1));
    giz.place(0, 0.17, -0.2, 0, -90);
    giz.expression(expr);
  };
  const floorPhone = () => phoneInHands(1);
  shots.floor = S({
    shadowSize: 4,
    apply: (c) => {
      resetRoom();
      bedUp(1); showBolts();
      onFloor(HOLD, 'neutral');
      floorPhone();
      screen('fl', feed(1100));
      return { ...C.orbit(c.u, { center: [0, 0.4, -1.4], radius: 2.4, height: 1.1, a0: 60, a1: 35, fov: 44 }), dof: 0.2 };
    },
  });
  shots.floorUp = S({
    shadowSize: 5,
    apply: (c) => {
      resetRoom();
      bedUp(1); showBolts();
      onFloor(HOLD, 'neutral');
      floorPhone();
      screen('fl', feed(1100));
      // worm's-eye: from the floor looking up past the phone at the bed on the ceiling
      return C.move(c.u, { pos: [0.6, 0.15, 0.9], look: [0, 2.3, -1.4], fov: 58 }, { pos: [0.5, 0.15, 0.7], look: [0, 2.5, -1.4], fov: 60 });
    },
  });
  shots.peace = S({
    shadowSize: 3,
    apply: (c) => {
      resetRoom();
      bedUp(1); showBolts();
      onFloor({ ...HOLD, head: [-5, 0, 0] }, 'happy');
      floorPhone();
      screen('fl', feed(1100));
      const head = giz.worldOf('head', [0, 0.15, 0]);
      const k = A.ease.inOutSine(c.u);
      return { pos: V(head.x + 0.35, head.y + 1.0 - 0.2 * k, head.z + 0.5), look: head, fov: 34, dof: 0.6 };
    },
  });
  // CREAK: bolts wobble and pop out of the ceiling
  shots.creak = S({
    shadowSize: 4,
    apply: (c) => {
      resetRoom();
      const tG = c.at('f6', 2);
      bedUp(1);
      bed.position.y = 2.85 - A.tween(c.t, tG, tG + 0.4, 'outBack') * 0.08 + A.wobble(c.t, c.at('f6', 0), { amp: 0.02, freq: 5, damp: 2 });
      bolts.forEach((b, i) => {
        b.visible = true; b.scale.setScalar(1);
        const ti = tG + i * 0.08;
        const out = A.fall(c.t, ti, 0, { bounce: 0 });
        b.position.set(BED0.x + b.userData.x, 2.85 - (c.t > ti ? (c.t - ti) * 0.3 + 4.9 * (c.t - ti) ** 2 : 0), BED0.z + b.userData.z);
        b.rotation.set(c.t > ti ? (c.t - ti) * 6 : Math.sin(c.T * 30) * 0.05, 0, 0);
      });
      spark.position.set(BED0.x + 0.72, 2.84, BED0.z - 1.05); spark.userData.update(c.t - tG);
      onFloor(HOLD, 'happy');
      floorPhone();
      screen('fl', feed(1100));
      return { ...C.move(c.u, { pos: [1.9, 1.9, 0.9], look: [0.4, 2.6, -1.0], fov: 46 }, { pos: [1.8, 1.95, 0.7], look: [0.4, 2.65, -1.1], fov: 44 }), dof: 0.1 };
    },
  });
  // SQUASH: the bed drops onto him – crash, dust, hold on the glowing phone peeking out
  shots.squash = S({
    shadowSize: 5, blur: 2,
    apply: (c) => {
      resetRoom();
      const tF = c.at('f7', 0) + 0.05;
      const drop = A.fall(c.t, tF, 2.85 - 1.25, { bounce: 0.1 });
      bed.position.set(BED0.x, 1.25 + drop, BED0.z);
      bed.rotation.set(0, 0, PI);
      onFloor(HOLD, c.t < tF + 0.3 ? 'shock' : 'sad');
      floorPhone();
      if (c.t > tF + 0.5) { phone.position.set(0.95, 0.03, -0.6); phone.rotation.set(-PI / 2, 0, 0.4); giz.root.visible = false; }
      screen('fl', feed(1100));
      const tLand = tF + Math.sqrt((2 * 1.6) / 9.81);
      dustBig.position.set(0, 0.2, -1.3); dustBig.userData.update(c.t - tLand, 1.6);
      const cam = C.move(c.u, { pos: [2.4, 1.2, 1.8], look: [0.2, 0.6, -1.3], fov: 52 }, { pos: [2.1, 0.8, 1.2], look: [0.6, 0.3, -1.0], fov: 50 });
      return C.shake(cam, c.t, tLand, 0.1, 0.6);
    },
  });
  // OUTRO under the end card: the flattened bed, the phone still glowing on the floor
  shots.outro = S({
    apply: (c) => {
      resetRoom();
      bed.position.set(BED0.x, 1.25, BED0.z); bed.rotation.set(0, 0, PI);
      giz.root.visible = false;
      phone.position.set(0.95, 0.03, -0.6); phone.rotation.set(-PI / 2, 0, 0.4);
      screen('end', feed(1100, 1));
      return C.orbit(c.u, { center: [0.3, 0.4, -1.1], radius: 3.2, height: 1.4, a0: 40, a1: 20, fov: 46 });
    },
  });

  return { sets, shots };
}
