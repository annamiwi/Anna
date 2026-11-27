// EPISODE: "Why is the charger cable never long enough to reach your bed?"
// Structure (reference formula): hook question -> catchphrase -> 4 escalating fixes,
// each "fix -> brief success -> 'Except/Unfortunately' new problem" -> absurd mega-fix
// -> punchline twist -> CTA end card.
// This file must not import anything: node reads `script`/`sfx`, the browser calls default().

export const script = [
  { id: 'hook1', say: 'Why is the charger cable', shot: 'hookPhone' },
  { id: 'hook2', say: 'never long enough', shot: 'hookPhone' },
  { id: 'hook3', say: 'to reach your bed?', shot: 'hookBed' },
  { id: 'catch', say: "Let's over-engineer that.", shot: 'catch' },

  { id: 'f1a', say: 'First,', shot: 'ext' },
  { id: 'f1b', say: 'tie twelve extension cables together.', shot: 'ext' },
  { id: 'f1c', say: 'Perfect!', shot: 'perfect' },
  { id: 'f1d', say: 'Except at night,', shot: 'trip' },
  { id: 'f1e', say: 'you trip over every single one.', shot: 'trip', pause: 0.2 },
  { id: 'f1f', say: 'Every. Single. Night.', shot: 'trip', pause: 0.3 },

  { id: 'f2a', say: 'So,', shot: 'ceiling' },
  { id: 'f2b', say: 'run them across the ceiling instead.', shot: 'ceiling' },
  { id: 'f2c', say: 'No more tripping!', shot: 'walkHappy' },
  { id: 'f2d', say: 'Unfortunately,', shot: 'tangle' },
  { id: 'f2e', say: 'every time you roll over,', shot: 'tangle' },
  { id: 'f2f', say: 'you get yanked out of bed.', shot: 'yank', pause: 0.3 },

  { id: 'f3a', say: 'Fine.', shot: 'battery' },
  { id: 'f3b', say: 'Bolt a car battery to your headboard.', shot: 'battery' },
  { id: 'f3c', say: 'Nice and charged.', shot: 'smug' },
  { id: 'f3d', say: 'Except it weighs as much as a fridge,', shot: 'sag' },
  { id: 'f3e', say: 'and your bed drops through the floor.', shot: 'crash' },
  { id: 'f3f', say: 'Straight onto the sofa.', shot: 'comfy' },
  { id: 'f3g', say: 'Comfy, though.', shot: 'comfy', pause: 0.35 },

  { id: 'f4a', say: 'Easy.', shot: 'roof' },
  { id: 'f4b', say: 'Cover the whole roof in solar panels,', shot: 'roof' },
  { id: 'f4c', say: 'and add a wind turbine.', shot: 'turbine' },
  { id: 'f4d', say: 'Now your house powers', shot: 'street' },
  { id: 'f4e', say: 'the entire street!', shot: 'street' },
  { id: 'f4f', say: 'Even the lampposts.', shot: 'street', pause: 0.25 },

  { id: 'g1', say: 'Except now,', shot: 'queue' },
  { id: 'g2', say: 'every neighbour wants to charge their phone', shot: 'queue' },
  { id: 'g3', say: 'in your bedroom.', shot: 'queue2', pause: 0.3 },
  { id: 'g4', say: 'So,', shot: 'tower' },
  { id: 'g5', say: 'build a charging tower in the front garden,', shot: 'tower' },
  { id: 'g6', say: 'with a hundred plugs,', shot: 'plugs' },
  { id: 'g7', say: 'a ticket machine,', shot: 'plugs' },
  { id: 'g8', say: 'and a waiting room.', shot: 'waiting' },
  { id: 'g9', say: 'Business is booming.', shot: 'waiting', pause: 0.4 },

  { id: 'tw1', say: 'And your phone?', shot: 'twist' },
  { id: 'tw2', say: 'Still on one percent,', shot: 'twist' },
  { id: 'tw3', say: 'because you never plugged it in.', shot: 'twist2', pause: 0.4 },
  { id: 'tw4', say: 'Classic.', shot: 'twist2', pause: 0.6 },
  { id: 'cta', say: 'Which fix would you use?', shot: 'outro' },
];

export const endcard = { at: 'cta' };
export const tail = 2.2;

export const sfx = [
  { at: 'hook1', sound: 'swish', gain: -14 },
  { at: 'catch', word: 1, sound: 'clank', gain: -8 },
  { at: 'catch', word: 1, offset: 0.05, sound: 'pop', gain: -10 },
  { at: 'f1b', word: 1, sound: 'zip', gain: -10 },
  { at: 'f1b', word: 3, sound: 'pop', gain: -12 },
  { at: 'f1b', word: 4, sound: 'pop2', gain: -12 },
  { at: 'f1c', sound: 'ding', gain: -12 },
  { at: 'f1e', word: 1, offset: 0.1, sound: 'trip', gain: -10 },
  { at: 'f1e', word: 3, sound: 'thud', gain: -5 },
  { at: 'f2b', word: 1, sound: 'whoosh', gain: -10 },
  { at: 'f2b', word: 3, sound: 'clank', gain: -12 },
  { at: 'f2b', word: 4, sound: 'clank', gain: -14 },
  { at: 'f2e', word: 3, sound: 'boing', gain: -10 },
  { at: 'f2f', word: 3, sound: 'zip', gain: -6 },
  { at: 'f2f', word: 3, offset: 0.1, sound: 'whoosh', gain: -8 },
  { at: 'f3b', word: 0, sound: 'pop2', gain: -9 },
  { at: 'f3b', word: 0, offset: 0.12, sound: 'clank', gain: -8 },
  { at: 'f3b', word: 3, sound: 'clank', gain: -10 },
  { at: 'f3b', word: 5, sound: 'spark', gain: -10 },
  { at: 'f3c', sound: 'powerup', gain: -12 },
  { at: 'f3d', word: 3, sound: 'thud', gain: -10 },
  { at: 'f3e', word: 3, sound: 'crash', gain: -3 },
  { at: 'f4b', word: 3, sound: 'pop', gain: -13 },
  { at: 'f4b', word: 5, sound: 'pop', gain: -13 },
  { at: 'f4b', word: 6, sound: 'pop2', gain: -13 },
  { at: 'f4c', word: 2, sound: 'riser', gain: -12 },
  { at: 'f4c', word: 3, sound: 'whoosh', gain: -10 },
  { at: 'f4d', word: 2, sound: 'powerup', gain: -10 },
  { at: 'f4e', word: 1, sound: 'ding', gain: -12 },
  { at: 'f3f', sound: 'boing', gain: -12 },
  { at: 'g2', word: 1, sound: 'swish', gain: -14 },
  { at: 'g3', word: 2, sound: 'thud', gain: -14 },
  { at: 'g5', word: 2, sound: 'riser', gain: -12 },
  { at: 'g5', word: 3, sound: 'whoosh', gain: -9 },
  { at: 'g6', word: 2, sound: 'pop', gain: -12 },
  { at: 'g6', word: 3, sound: 'pop2', gain: -12 },
  { at: 'g7', word: 1, sound: 'clank', gain: -10 },
  { at: 'g7', word: 2, sound: 'ding', gain: -14 },
  { at: 'g8', word: 2, sound: 'pop2', gain: -9 },
  { at: 'g9', word: 2, sound: 'ding', gain: -10 },
  { at: 'tw2', word: 2, sound: 'powerdown', gain: -10 },
  { at: 'tw3', word: 4, sound: 'thud', gain: -14 },
  { at: 'cta', sound: 'pop', gain: -8 },
];

export default function build({ THREE, world, Character, mixPose, addPose, walkPose, idleBreath, props: P, anim: A, cam: C }) {
  const { box, cyl, sphere, group, at, mat, emissive, ground, texMat, sh } = P;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const D2R = Math.PI / 180;

  // ============ CHARACTER ============
  const giz = new Character();
  const gizSet = group(giz.root);

  // ============ BEDROOM ============
  const bedroom = new THREE.Group();
  const wallMat = mat('#cfe2f2', { roughness: 0.95 });
  const floorMat = texMat(P.plankTex('#dcb487', [3, 3]), { roughness: 0.7 });
  const floor = ground(12, floorMat);
  bedroom.add(floor);
  const backWall = box(6.4, 2.9, 0.12, wallMat, 0); at(backWall, 0, 1.45, -2.66); bedroom.add(backWall);
  const leftWall = box(0.12, 2.9, 5.4, wallMat, 0); at(leftWall, -3.06, 1.45, 0); bedroom.add(leftWall);
  const rightWall = box(0.12, 2.9, 5.4, wallMat, 0); at(rightWall, 3.06, 1.45, 0); bedroom.add(rightWall);
  const ceiling = box(6.4, 0.1, 5.4, mat('#f3f0ea'), 0); at(ceiling, 0, 2.9, 0); bedroom.add(ceiling);
  const skirting = [box(6.2, 0.1, 0.03, '#ffffff', 0), box(0.03, 0.1, 5.2, '#ffffff', 0), box(0.03, 0.1, 5.2, '#ffffff', 0)];
  at(skirting[0], 0, 0.05, -2.59); at(skirting[1], -2.99, 0.05, 0); at(skirting[2], 2.99, 0.05, 0); bedroom.add(...skirting);
  // window with glowing sky
  const winFrame = box(1.5, 1.3, 0.1, '#ffffff', 0.02); at(winFrame, 0.9, 1.65, -2.58);
  const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.1), new THREE.MeshBasicMaterial({ color: '#f6d6c4' }));
  at(winGlass, 0.9, 1.65, -2.52);
  const winBar = box(0.05, 1.1, 0.04, '#ffffff', 0); at(winBar, 0.9, 1.65, -2.51);
  bedroom.add(winFrame, winGlass, winBar);
  const door = box(0.08, 2.05, 0.95, '#f2efe8', 0.02); at(door, 2.98, 1.03, -1.5); bedroom.add(door);
  const knob = sphere(0.04, '#c9a64a'); at(knob, 2.92, 1.0, -1.15); bedroom.add(knob);
  const rug = box(2.2, 0.02, 1.6, mat('#e48a74', { roughness: 1 }), 0.01); at(rug, 0.6, 0.01, 0.4); bedroom.add(rug);
  const frame1 = box(0.7, 0.5, 0.04, '#2f3542', 0.01); at(frame1, -1.6, 2.05, -2.58); bedroom.add(frame1);
  const art = box(0.6, 0.4, 0.02, '#f2c230', 0); at(art, -1.6, 2.05, -2.555); bedroom.add(art);
  const plant = group(cyl(0.14, 0.11, 0.3, '#d06a3a'), sphere(0.25, '#4f9a3c'));
  plant.children[0].position.y = 0.15; plant.children[1].position.y = 0.45; at(plant, 2.5, 0, -2.2); bedroom.add(plant);

  // bed (own group so it can sag / fall)
  const bed = new THREE.Group();
  const bedFrame = box(1.6, 0.3, 2.25, '#8a5a3b', 0.04); at(bedFrame, 0, 0.28, 0);
  const legs = [];
  for (const [x, z] of [[-0.72, -1.05], [0.72, -1.05], [-0.72, 1.05], [0.72, 1.05]]) { const l = box(0.1, 0.15, 0.1, '#6e452c', 0.02); at(l, x, 0.075, z); legs.push(l); bed.add(l); }
  const mattress = box(1.5, 0.2, 2.15, '#f7f7f4', 0.07); at(mattress, 0, 0.52, 0);
  const duvet = box(1.56, 0.12, 1.4, '#4f86c6', 0.06); at(duvet, 0, 0.64, 0.36);
  const duvetFold = box(1.58, 0.08, 0.2, '#f7f7f4', 0.04); at(duvetFold, 0, 0.7, -0.32);
  const pillow = box(0.9, 0.16, 0.42, '#ffffff', 0.08); at(pillow, 0, 0.68, -0.82);
  const headboard = box(1.7, 1.2, 0.12, '#8a5a3b', 0.05); at(headboard, 0, 0.6, -1.15);
  bed.add(bedFrame, mattress, duvet, duvetFold, pillow, headboard);
  // car battery on the headboard (appears in fix 3)
  const battery = new THREE.Group();
  const bBody = box(0.55, 0.38, 0.32, '#1e2126', 0.03);
  const bTop = box(0.57, 0.05, 0.34, '#2c3038', 0.02); bTop.position.y = 0.21;
  const tPos = cyl(0.04, 0.045, 0.08, '#d8342c', 16); at(tPos, 0.17, 0.27, 0);
  const tNeg = cyl(0.04, 0.045, 0.08, '#2a2a2a', 16); at(tNeg, -0.17, 0.27, 0);
  const label = P.sign('12V  MAX', { w: 0.4, h: 0.14, bg: '#f2c230', fg: '#1e2126', font: '800 150px Inter', border: null }); at(label, 0, 0.02, 0.165);
  const leds = [0, 1, 2].map((i) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.01), emissive('#3cff6b', 3)); at(l, -0.08 + i * 0.08, 0.14, 0.166); return l; });
  battery.add(bBody, bTop, tPos, tNeg, label, ...leds);
  const bolts = [-0.2, 0.2].map((x) => { const b = cyl(0.03, 0.03, 0.06, '#c0c6cc', 12); b.rotation.x = Math.PI / 2; at(b, x, -0.1, 0.17); b.rotation.x = Math.PI / 2; return b; });
  battery.add(...bolts);
  at(battery, 0, 1.38, -1.05);
  bed.add(battery);
  at(bed, -1.75, 0, -1.4);
  bedroom.add(bed);
  const nightstand = box(0.5, 0.5, 0.45, '#9c6a44', 0.03); at(nightstand, -0.6, 0.25, -2.3); bedroom.add(nightstand);
  const lamp = group(cyl(0.05, 0.08, 0.3, '#2f3542'), cyl(0.12, 0.17, 0.2, '#ffe9b8'));
  lamp.children[1].position.y = 0.25; at(lamp, -0.6, 0.65, -2.3); bedroom.add(lamp);

  // socket on the right wall
  const SOCKET = V(2.99, 0.32, 0.55);
  const socket = group(box(0.03, 0.16, 0.16, '#ffffff', 0.01), box(0.02, 0.025, 0.012, '#333', 0), box(0.02, 0.025, 0.012, '#333', 0));
  socket.children[1].position.set(-0.015, 0.0, -0.03); socket.children[2].position.set(-0.015, 0.0, 0.03);
  at(socket, SOCKET.x, SOCKET.y, SOCKET.z); bedroom.add(socket);

  // phone + short original cable (hook)
  const phone = P.phone('#262a33');
  bedroom.add(phone);
  const hookCable = P.cable([[2.96, 0.32, 0.55], [2.85, 0.28, 0.55], [2.72, 0.15, 0.55], [2.6, 0.05, 0.55]], 0.012, '#ffffff');
  bedroom.add(hookCable);

  // 12 extension cables on the floor: orange cord with white junction blocks
  const floorPath = [[2.95, 0.32, 0.55], [2.75, 0.04, 0.6], [2.2, 0.04, 1.2], [1.4, 0.04, 0.8], [0.9, 0.04, 1.5], [0.2, 0.04, 1.1], [-0.2, 0.04, 0.3], [0.4, 0.04, -0.3], [-0.1, 0.04, -0.9], [-0.55, 0.04, -0.4], [-0.75, 0.1, -1.0], [-0.85, 0.62, -1.1]];
  const floorCord = P.growCable(floorPath, 0.025, '#ff8c1a');
  bedroom.add(floorCord);
  const floorCurve = new THREE.CatmullRomCurve3(floorPath.map((p) => V(...p)));
  const junctions = [];
  for (let i = 1; i <= 11; i++) {
    const j = box(0.12, 0.06, 0.08, '#f4f4f4', 0.015);
    const p = floorCurve.getPoint(i / 12);
    j.position.copy(p).setY(0.04);
    const tan = floorCurve.getTangent(i / 12);
    j.rotation.y = Math.atan2(tan.x, tan.z);
    junctions.push(j);
    bedroom.add(j);
  }
  // ceiling route
  const ceilPath = [[2.95, 0.32, 0.55], [2.9, 1.4, 0.55], [2.9, 2.8, 0.55], [1.5, 2.8, 0.2], [0.0, 2.8, -0.5], [-1.4, 2.8, -1.0], [-1.6, 2.5, -1.15], [-1.7, 1.6, -1.25], [-1.75, 0.9, -1.25]];
  const ceilCord = P.growCable(ceilPath, 0.025, '#ff8c1a');
  bedroom.add(ceilCord);
  const ceilCurve = new THREE.CatmullRomCurve3(ceilPath.map((p) => V(...p)));
  const hooks = [0.32, 0.45, 0.58, 0.71, 0.82].map((u) => { const h = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 16), mat('#9aa3ad', { metalness: 0.7, roughness: 0.3 })); h.position.copy(ceilCurve.getPoint(u)).setY(2.82); h.userData.u = u; bedroom.add(h); return h; });
  // dangling cable from ceiling to the yanked character (dynamic)
  let yankCable = null;
  const setYankCable = (from, to) => {
    if (yankCable) { bedroom.remove(yankCable); yankCable.geometry.dispose(); }
    const mid = from.clone().lerp(to, 0.5);
    yankCable = P.cable([[from.x, from.y, from.z], [mid.x + 0.02, mid.y, mid.z], [to.x, to.y, to.z]], 0.022, '#ff8c1a');
    bedroom.add(yankCable);
  };
  const dustRoom = P.puff(10, '#d9cbb8', 0.16, 7); bedroom.add(dustRoom);
  const sparkFx = P.sparks(16, '#ffd66b', 3); bedroom.add(sparkFx);
  // floor cracks under the bed
  const cracks = [];
  for (let i = 0; i < 7; i++) {
    const c = box(0.6 + A.rand(i) * 0.6, 0.012, 0.03, '#2b1e14', 0);
    const a = A.rand(i * 3) * Math.PI * 2;
    c.position.set(-1.75 + Math.cos(a) * 0.9, 0.006, -1.4 + Math.sin(a) * 0.9);
    c.rotation.y = a + 0.4;
    cracks.push(c);
    bedroom.add(c);
  }

  // ============ LIVING ROOM (downstairs, for the crash) ============
  const living = new THREE.Group();
  living.add(ground(14, texMat(P.plankTex('#b78657', [4, 4]))));
  const lWall = mat('#f1d9a6', { roughness: 0.95 });
  const lb = box(8, 3.2, 0.12, lWall, 0); at(lb, 0, 1.6, -3.5); living.add(lb);
  const ll = box(0.12, 3.2, 7, lWall, 0); at(ll, -4, 1.6, 0); living.add(ll);
  const lr = box(0.12, 3.2, 7, lWall, 0); at(lr, 4, 1.6, 0); living.add(lr);
  // ceiling with a bed-shaped hole
  const cm = mat('#f3f0ea');
  const cParts = [[0, 3.2, -2.8, 8, 1.4], [0, 3.2, 1.9, 8, 3.2], [-3.1, 3.2, -0.9, 1.8, 2.4], [2.0, 3.2, -0.9, 4.0, 2.4]];
  for (const [x, y, z, w, d] of cParts) { const c = box(w, 0.2, d, cm, 0); at(c, x, y, z); living.add(c); }
  const sofa = group(box(2.2, 0.45, 0.9, '#3f6fb5', 0.12), box(2.2, 0.6, 0.25, '#3f6fb5', 0.1), box(0.25, 0.6, 0.9, '#3f6fb5', 0.1), box(0.25, 0.6, 0.9, '#3f6fb5', 0.1));
  sofa.children[0].position.y = 0.32; sofa.children[1].position.set(0, 0.7, -0.35); sofa.children[2].position.set(-1.0, 0.5, 0); sofa.children[3].position.set(1.0, 0.5, 0);
  at(sofa, 1.8, 0, -2.7); living.add(sofa);
  const tv = group(box(1.5, 0.85, 0.07, '#15171c', 0.02), box(0.9, 0.4, 0.35, '#5a3c2a', 0.03));
  tv.children[0].position.y = 1.25; tv.children[1].position.y = 0.2; at(tv, -2.8, 0, 0.6, Math.PI / 2); living.add(tv);
  const lplant = group(cyl(0.2, 0.15, 0.45, '#2f6f8f'), sphere(0.42, '#4f9a3c'));
  lplant.children[0].position.y = 0.22; lplant.children[1].position.y = 0.75; at(lplant, 3.3, 0, -2.9); living.add(lplant);
  const bed2 = bed.clone(true); // the falling bed (contains battery clone)
  living.add(bed2);
  const lSocket = socket.clone(); at(lSocket, 3.93, 0.32, 1.2); living.add(lSocket);
  const lPhone = P.phone('#262a33'); living.add(lPhone);
  lPhone.userData.setScreen(P.batteryScreen(1));
  // loose plug: the twist
  const plug = group(box(0.07, 0.05, 0.11, '#ffffff', 0.015), box(0.008, 0.008, 0.04, '#c9a64a', 0), box(0.008, 0.008, 0.04, '#c9a64a', 0));
  plug.children[1].position.set(-0.018, 0, 0.07); plug.children[2].position.set(0.018, 0, 0.07);
  at(plug, 3.55, 0.03, 1.15, Math.PI / 2 + 0.5); living.add(plug);
  const lCable = P.cable([[3.55, 0.03, 1.15], [3.0, 0.03, 1.0], [2.0, 0.03, 0.4], [0.6, 0.03, 0.2], [-0.2, 0.03, -0.3], [-0.5, 0.03, -0.6]], 0.025, '#ff8c1a');
  living.add(lCable);
  const debris = [];
  for (let i = 0; i < 14; i++) {
    const d = box(0.15 + A.rand(i) * 0.3, 0.05, 0.1 + A.rand(i + 9) * 0.25, i % 3 ? '#c79a6b' : '#f3f0ea', 0.01);
    d.userData.x = -1.0 + (A.rand(i * 2) - 0.5) * 2.4; d.userData.z = -0.9 + (A.rand(i * 5) - 0.5) * 2.0; d.userData.r = A.rand(i * 7) * 6;
    debris.push(d); living.add(d);
  }
  const dustBig = P.puff(16, '#e3d6c3', 0.32, 13); dustBig.position.set(-1.0, 0.15, -0.9); living.add(dustBig);
  const lightL = new THREE.PointLight('#ffe2b0', 6, 9, 1.6); lightL.position.set(0, 2.6, 0.5); living.add(lightL);

  // ============ TOWN (exterior) ============
  const town = new THREE.Group();
  town.add(ground(400, texMat(P.noiseTex('#6fae4e', 18, 14000, 512, [60, 60], 'grass'), { roughness: 1 })));
  const road = box(400, 0.04, 7, texMat(P.noiseTex('#4a4c52', 14, 9000, 512, [50, 1], 'road')), 0); at(road, 0, 0.02, 14); town.add(road);
  for (let i = -20; i <= 20; i++) { const d = box(1.6, 0.045, 0.18, '#f1f1f1', 0); at(d, i * 4, 0.03, 14); town.add(d); }
  const pave1 = box(400, 0.12, 2.2, '#c9c6c0', 0.02); at(pave1, 0, 0.06, 9.4); town.add(pave1);
  const pave2 = box(400, 0.12, 2.2, '#c9c6c0', 0.02); at(pave2, 0, 0.06, 18.6); town.add(pave2);
  const HOUSE_X = [-36, -24, -12, 0, 12, 24, 36];
  const houses = [];
  const houseCols = ['#efe6da', '#e7d2c1', '#f2e8c9', '#e0e6ea', '#efe6da', '#e9d7d0', '#e7e1cf'];
  const doorCols = ['#c0392b', '#2e5fa3', '#2e8b57', '#c0392b', '#7d3c98', '#2e5fa3', '#d35400'];
  HOUSE_X.forEach((x, i) => {
    const isOurs = x === 0;
    const h = P.house({ w: 7, d: 6, h: 5.4, wall: houseCols[i], door: doorCols[i], brick: isOurs, roof: '#41444d' });
    at(h, x, 0, 0); town.add(h); houses.push(h);
    const fence = box(8, 0.5, 0.08, '#ffffff', 0.02); at(fence, x, 0.25, 7.9); town.add(fence);
    const hedgeB = P.hedge(2.2, 0.8); at(hedgeB, x + 4.4, 0.4, 6); town.add(hedgeB);
  });
  // opposite side of the street
  [-30, -18, -6, 6, 18, 30].forEach((x, i) => { const h = P.house({ w: 7, d: 6, h: 5.4, wall: houseCols[(i + 3) % 7], door: doorCols[(i + 2) % 7], roof: '#3b3e47' }); at(h, x, 0, 27, Math.PI); town.add(h); houses.push(h); });
  for (let i = 0; i < 16; i++) { const t = P.tree(1.1 + A.rand(i) * 0.5, i); at(t, -45 + i * 6 + A.rand(i * 3) * 2, 0, -9 - A.rand(i * 4) * 4); town.add(t); }
  // street lamps
  const lampHeads = [];
  for (let i = -5; i <= 5; i++) {
    const pole = cyl(0.07, 0.09, 4.2, '#2b2e35', 10); at(pole, i * 8 + 4, 2.1, 10.3);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), new THREE.MeshStandardMaterial({ color: '#fff4d6', emissive: '#ffd690', emissiveIntensity: 0 }));
    at(head, i * 8 + 4, 4.25, 10.3);
    town.add(pole, head); lampHeads.push(head);
  }
  // solar panels on the +x roof slope of our house
  const ours = houses[3];
  const roofH = 5.4 * 0.45, halfW = 3.5 + 0.3, slope = Math.atan2(roofH, halfW);
  const panels = [];
  for (let s of [1, -1]) for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const pnl = group(box(1.05, 0.05, 1.05, '#c8ccd2', 0.01), box(0.98, 0.02, 0.98, mat('#1d3f8f', { roughness: 0.25, metalness: 0.3 }), 0));
    pnl.children[1].position.y = 0.03;
    const along = 0.75 + r * 1.15; // distance from eave along slope
    const px = s * (halfW - along * Math.cos(slope)) + 0, py = 5.4 + along * Math.sin(slope) + 0.06;
    pnl.position.set(px, py, -2.4 + c * 1.2);
    pnl.rotation.z = s * slope;
    pnl.userData.order = r + c * 0.6 + (s < 0 ? 3 : 0);
    ours.add(pnl); panels.push(pnl);
  }
  // wind turbine in the back garden
  const turbine = new THREE.Group();
  const tower = cyl(0.18, 0.35, 11, '#f4f4f4', 18); tower.position.y = 5.5;
  const nacelle = box(0.6, 0.6, 1.4, '#f4f4f4', 0.2); nacelle.position.set(0, 11.1, 0);
  const rotor = new THREE.Group(); rotor.position.set(0, 11.1, 0.8);
  const hub = sphere(0.3, '#f4f4f4'); rotor.add(hub);
  for (let i = 0; i < 3; i++) { const b = box(0.35, 4.2, 0.08, '#ffffff', 0.04); b.position.y = 2.1; const bw = new THREE.Group(); bw.add(b); bw.rotation.z = (i * 2 * Math.PI) / 3; rotor.add(bw); }
  turbine.add(tower, nacelle, rotor);
  at(turbine, -6, 0, -4);
  town.add(turbine);
  // power cables to the neighbours (grow along)
  const powerLines = [];
  for (const x of [-36, -24, -12, 12, 24, 36]) {
    const a = [0, 7.9, 0], b = [x, 7.9, 0];
    const pts = [a, [(a[0] + b[0]) * 0.25, 7.2, 0], [(a[0] + b[0]) * 0.5, 6.9, 0], [(a[0] + b[0]) * 0.75, 7.2, 0], b];
    const l = P.growCable(pts, 0.06, '#ff8c1a');
    l.userData.dist = Math.abs(x);
    town.add(l); powerLines.push(l);
  }
  for (const x of [-6, 6]) { const l = P.growCable([[0, 7.9, 0], [x * 0.5, 6.8, 13], [x, 6.4, 24]], 0.06, '#ff8c1a'); l.userData.dist = 30; town.add(l); powerLines.push(l); }
  const ourPlug = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), emissive('#ffcc55', 2)); at(ourPlug, 0, 7.9, 0); town.add(ourPlug);

  // charging tower in the front garden (loop 5)
  const cTower = new THREE.Group();
  const tBody = box(1.6, 7, 1.6, '#ff8c1a', 0.12); tBody.position.y = 3.5;
  const tCap = box(2.0, 0.5, 2.0, '#2b2e35', 0.1); tCap.position.y = 7.25;
  const tBolt = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 4), emissive('#ffe14d', 2.5)); tBolt.position.y = 7.95;
  cTower.add(tBody, tCap, tBolt);
  const plugs = [];
  for (let side = 0; side < 4; side++) for (let r = 0; r < 5; r++) for (let q = 0; q < 5; q++) {
    const pl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.05), new THREE.MeshStandardMaterial({ color: '#f4f4f4', emissive: '#3cff6b', emissiveIntensity: 0 }));
    const a = side * Math.PI / 2;
    const u = -0.56 + q * 0.28, y = 1.4 + r * 0.55;
    pl.position.set(Math.sin(a) * 0.83 + Math.cos(a) * u, y, Math.cos(a) * 0.83 - Math.sin(a) * u);
    pl.rotation.y = a;
    pl.userData.order = r * 0.2 + q * 0.05 + side * 0.02;
    cTower.add(pl); plugs.push(pl);
  }
  const ticket = group(box(0.6, 1.5, 0.5, '#d63031', 0.06), box(0.4, 0.25, 0.02, emissive('#ffe14d', 1.5), 0));
  ticket.children[1].position.set(0, 1.15, 0.26); ticket.children[0].position.y = 0.75;
  at(ticket, 1.6, 0, 1.3, -0.3); cTower.add(ticket);
  const waiting = new THREE.Group();
  const wr = box(3.2, 2.2, 2.0, '#e8f1f8', 0.08); wr.position.y = 1.1;
  const wrRoof = box(3.5, 0.2, 2.3, '#2e86de', 0.05); wrRoof.position.y = 2.3;
  const wrSign = P.sign('WAITING ROOM', { w: 2.4, h: 0.45, bg: '#2e86de', fg: '#ffffff', border: '#ffffff' }); wrSign.position.set(0, 2.7, 0.9);
  waiting.add(wr, wrRoof, wrSign);
  at(waiting, -3.4, 0, 1.0); cTower.add(waiting);
  at(cTower, 5.0, 0, 4.3);
  town.add(cTower);
  // neighbours (same rig, own colours, no goggles = only Gizmo wears them)
  const NB = [['#3a7bd5', '#4a2c1a'], ['#e84393', '#1b1b1b'], ['#00b894', '#c98d2a'], ['#6c5ce7', '#5b3a1f'], ['#fdcb6e', '#2d2d2d'], ['#d63031', '#7a4a24']];
  const neighbours = NB.map(([hoodie, hair], i) => { const n = new Character({ hoodie, hoodieDark: hoodie, hair, noGoggles: true, skin: ['#f1c7a5', '#c68e62', '#8d5a3b'][i % 3] }); n.setGoggles(0); return n; });
  const nbSet = group(...neighbours.map((n) => n.root));
  const nbPhones = neighbours.map(() => { const ph = P.phone('#22252d'); ph.scale.setScalar(1.6); nbSet.add(ph); return ph; });

  const sets = [bedroom, living, town, gizSet, nbSet];

  // ============ helpers ============
  const showFloorCord = (u) => { floorCord.visible = u > 0; floorCord.userData.grow(u); junctions.forEach((j, i) => { const s = A.pop(u * 12, i + 0.5, 0.6); j.scale.setScalar(s); j.visible = s > 0.01; }); };
  const showCeilCord = (u) => { ceilCord.visible = u > 0; ceilCord.userData.grow(u); hooks.forEach((h) => { const s = A.pop(u, h.userData.u - 0.05, 0.12); h.scale.setScalar(s); h.visible = s > 0.01; }); };
  const resetBedroom = () => {
    showFloorCord(0); showCeilCord(0); hookCable.visible = false; phone.visible = false;
    battery.visible = false; cracks.forEach((c) => (c.visible = false));
    bed.position.y = 0; bed.rotation.set(0, 0, 0); legs.forEach((l) => l.scale.set(1, 1, 1));
    if (yankCable) yankCable.visible = false;
    dustRoom.userData.update(-1); sparkFx.userData.update(-1);
    winGlass.material.color.set('#f6d6c4'); ceiling.visible = true;
  };
  const holdPhone = (hand = 'rHand', screen) => {
    phone.visible = true;
    const p = giz.worldOf(hand, [0, -0.08, 0.05]);
    phone.position.copy(p);
    if (screen) phone.userData.setScreen(screen);
  };
  // lying on the bed: head on pillow, facing up
  const lieOnBed = (extra = {}) => {
    giz.pose(mixPose('idle', { lShoulder: [0, 0, 18], rShoulder: [0, 0, -18], lHip: [0, 0, 3], rHip: [0, 0, -3], ...extra }, 1));
    giz.place(-1.75, 0.77 + bed.position.y, -0.35, 0, -90);
  };
  let screenState = '';
  const setPhoneScreen = (key, fn) => { if (screenState !== key) { phone.userData.setScreen(fn); screenState = key; } };

  // ============ SHOTS ============
  const shots = {};

  // HOOK 1: close-up phone dangling from a too-short cable, pendulum sway, 2% red. Slow push-in.
  shots.hookPhone = {
    preset: 'indoor', set: [bedroom], shadowSize: 3,
    apply: (c) => {
      resetBedroom();
      hookCable.visible = true; phone.visible = true;
      setPhoneScreen('2', P.batteryScreen(2));
      const sw = Math.sin(c.T * 3.2) * 0.25 * Math.exp(-c.t * 0.3);
      phone.position.set(2.6 + Math.sin(sw) * 0.05, 0.0 + 0.075, 0.55);
      phone.rotation.set(-Math.PI / 2 + 0.15, 0, 0.4 + sw * 0.3);
      return { ...C.move(c.u, { pos: [1.7, 0.55, 1.6], look: [2.6, 0.12, 0.55], fov: 34 }, { pos: [2.0, 0.42, 1.2], look: [2.65, 0.1, 0.55], fov: 30 }), dof: 0.5 };
    },
  };

  // HOOK 2: medium: Gizmo sitting on the bed edge stretching an arm toward the far phone, annoyed.
  shots.hookBed = {
    preset: 'indoor', set: [bedroom, gizSet],
    apply: (c) => {
      resetBedroom(); hookCable.visible = true; phone.visible = true; ceiling.visible = false;
      phone.position.set(2.6, 0.012, 0.55); phone.rotation.set(-Math.PI / 2, 0, 0.4);
      const strain = Math.sin(c.T * 9) * 3;
      giz.pose(addPose(mixPose('sit', { ...{ y: -0.4, lHip: [-80, 0, 6], rHip: [-75, 0, -6], lKnee: [80, 0, 0], rKnee: [75, 0, 0] }, spine: [18, -25, 0], rShoulder: [-80 + strain, -20, -15], rElbow: [-3, 0, 0], lShoulder: [10, 0, 30], head: [-6, -15, 0] }, A.tween(c.t, 0, 0.6)), {}));
      giz.place(-0.95, 0.15, -1.2, 75);
      giz.expression('angry', c.t > 1.2 && c.t < 1.32 ? 1 : 0);
      giz.setGoggles(0);
      // top-down 'floor plan' shot: screen-up = +X so the bed (bottom) and the phone (top) are both in frame
      return { ...C.move(c.u, { pos: [0.35, 7.2, -0.3], look: [0.35, 0, -0.35], fov: 52 }, { pos: [0.35, 6.4, -0.3], look: [0.35, 0, -0.35], fov: 52 }), up: [1, 0, 0], shadowCenter: [0.3, 0, -0.3], shadowSize: 5 };
    },
  };

  // CATCHPHRASE: close-up, determined face; goggles snap down on "over-engineer". push-in.
  shots.catch = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 3,
    apply: (c) => {
      resetBedroom();
      const snap = c.at('catch', 1);
      giz.pose(addPose(idleBreath(c.T, 'idle'), { head: [-4, -8, 0] }));
      giz.place(0.4, 0, 0.6, -15);
      // hands go up to the goggles just before the snap
      const hands = A.tween(c.t, snap - 0.45, snap - 0.15, 'outCubic') * (1 - A.tween(c.t, snap + 0.15, snap + 0.5));
      giz.pose(mixPose(addPose(idleBreath(c.T, 'idle'), { head: [-4, -8, 0] }), 'goggleGrab', hands * 0.9));
      giz.setGoggles(A.ease.outBounce(A.seg(c.t, snap, snap + 0.28)));
      giz.expression(c.t < snap ? 'determined' : 'smug');
      const head = giz.worldOf('head', [0, 0.15, 0]);
      const k = A.ease.inOutSine(c.u);
      return { pos: V(head.x - 0.45 + 0.1 * k, head.y + 0.0, head.z + 1.75 - 0.4 * k), look: head.clone().add(V(0, -0.05, 0)), fov: 30, dof: 0.9, maxblur: 0.01 };
    },
  };

  // FIX 1: high wide: orange extension cords zip from the socket across the floor to the bed (grow + junction pops)
  shots.ext = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 5,
    apply: (c) => {
      resetBedroom();
      const u = A.tween(c.t, c.at('f1b', 1) - 0.1, c.end('f1b') - 0.1, 'inOutSine');
      showFloorCord(u);
      giz.pose(idleBreath(c.T, 'handsHips'));
      giz.place(0.5, 0, -1.7, 20);
      giz.expression('happy');
      giz.setGoggles(1);
      return C.move(c.u, { pos: [2.5, 2.5, 2.9], look: [-0.2, 0.2, -0.7], fov: 58 }, { pos: [1.5, 2.4, 3.1], look: [-0.4, 0.2, -0.7], fov: 56 });
    },
  };

  // PERFECT: Gizmo in bed with the phone on the chest, charging. gentle push-in.
  shots.perfect = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 3,
    apply: (c) => {
      resetBedroom(); showFloorCord(1);
      lieOnBed({ rShoulder: [-40, 0, -10], rElbow: [-100, 0, 0], head: [-15, 0, 0] });
      giz.expression('happy');
      giz.setGoggles(0);
      holdPhone('rHand');
      phone.rotation.set(-0.2, 0, 0);
      setPhoneScreen('chg', P.batteryScreen(64, true));
      return { ...C.move(c.u, { pos: [-0.6, 1.7, -0.2], look: [-1.75, 0.8, -1.6], fov: 38 }, { pos: [-0.85, 1.55, -0.5], look: [-1.75, 0.8, -1.65], fov: 36 }), dof: 0.5 };
    },
  };

  // TRIP (night): side tracking shot, Gizmo walks, foot catches a cord, face-plant + dust + camera shake
  shots.trip = {
    preset: 'night', presetOverrides: { hemiI: 1.7, sunI: 1.4, exposure: 1.35, hemiGround: '#3a4560' }, set: [bedroom, gizSet], shadowSize: 5, blur: 2,
    apply: (c) => {
      resetBedroom(); showFloorCord(1);
      winGlass.material.color.set('#2a3a66');
      const tTrip = c.at('f1e', 2) - 0.15;
      const x = 2.4 - Math.min(c.t, tTrip) * 0.9;
      if (c.t < tTrip) {
        giz.pose(walkPose(c.t * 0.9));
        giz.place(x, 0, 1.3, -90);
        giz.expression('neutral');
      } else {
        const f = A.seg(c.t, tTrip, tTrip + 0.45);
        const pitch = A.ease.inQuad(f) * 82;
        giz.pose(mixPose(walkPose(tTrip * 0.9), 'fall', A.ease.outCubic(f)));
        giz.place(x - A.ease.outCubic(f) * 0.5, 0.0 + f * 0.05, 1.3, -90, pitch);
        giz.expression(f < 0.4 ? 'shock' : 'sad');
        dustRoom.position.set(x - 1.5, 0.05, 1.3);
        dustRoom.userData.update(c.t - (tTrip + 0.45));
      }
      giz.setGoggles(0);
      const fx = 2.4 - Math.min(c.t, tTrip + 0.4) * 0.9;
      const cam = { pos: V(fx - 0.3, 0.95, 4.4), look: V(fx - 0.5, 0.8, 1.3), fov: 46 };
      return C.shake(cam, c.t, tTrip + 0.45, 0.05);
    },
  };

  // FIX 2: crane up from floor to ceiling while the cord zips along the ceiling hooks
  shots.ceiling = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 6,
    apply: (c) => {
      resetBedroom();
      const u = A.tween(c.t, c.at('f2b', 1) - 0.05, c.end('f2b'), 'inOutSine');
      showCeilCord(u);
      giz.pose(idleBreath(c.T, 'pointUp'));
      giz.place(1.9, 0, -0.9, 200);
      giz.expression('happy'); giz.setGoggles(1);
      return C.move(c.u, { pos: [-0.6, 0.7, 2.4], look: [1.8, 0.9, -0.6], fov: 54 }, { pos: [-0.9, 1.0, 2.4], look: [1.0, 2.7, -0.5], fov: 58 }, 'inOutCubic');
    },
  };

  // NO MORE TRIPPING: confident strut toward camera under the ceiling cord
  shots.walkHappy = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 5,
    apply: (c) => {
      resetBedroom(); showCeilCord(1);
      const z = -0.6 + c.t * 0.85;
      giz.pose(walkPose(c.t * 1.0, { swing: 1.2, bounce: 1.4 }));
      giz.place(0.8, 0, z, 0);
      giz.expression('grin'); giz.setGoggles(0);
      return { ...C.move(c.u, { pos: [0.3, 1.1, 4.6], look: [0.8, 1.2, z], fov: 44 }, { pos: [0.2, 1.0, 4.1], look: [0.8, 1.3, z], fov: 46 }), dof: 0.15 };
    },
  };

  // TANGLE: lying in bed, cord hanging from the ceiling wrapped around the wrist; he rolls over
  shots.tangle = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 3.5,
    apply: (c) => {
      resetBedroom(); showCeilCord(1);
      const roll = A.tween(c.t, c.at('f2e', 3) - 0.1, c.at('f2e', 3) + 0.5, 'inOutCubic');
      lieOnBed({ rShoulder: [-20, 0, -40], lShoulder: [0, 0, 18 + roll * 40], head: [0, roll * 35, 0] });
      giz.root.rotation.z = roll * -0.6;
      giz.expression(roll > 0.5 ? 'shock' : 'neutral', c.t % 3 < 0.12 ? 1 : 0);
      const wrist = giz.worldOf('rHand');
      setYankCable(V(-1.6, 2.85, -1.15), wrist);
      return { ...C.orbit(c.u, { center: [-1.75, 0.8, -1.4], radius: 2.6, height: 1.6, a0: 35, a1: 15, fov: 42 }), dof: 0.25 };
    },
  };

  // YANK: the cord snaps tight and pulls him up to the ceiling, dangling like a puppet. low angle + shake
  shots.yank = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 4, blur: 3,
    apply: (c) => {
      resetBedroom(); showCeilCord(1);
      const tY = c.at('f2f', 3) - 0.05;
      const lift = A.ease.outBack(A.seg(c.t, tY, tY + 0.4), 1.3);
      const sway = A.wobble(c.t, tY + 0.3, { amp: 14, freq: 1.4, damp: 0.9 });
      const kick = Math.sin(c.T * 11) * 18 * (c.t > tY ? 1 : 0);
      if (lift <= 0) {
        lieOnBed({ rShoulder: [-160, 0, -10], head: [0, 30, 0] });
        giz.root.rotation.z = -0.6;
        giz.expression('shock');
      } else {
        giz.pose({ ...mixPose('idle', { rShoulder: [0, 0, -175], rElbow: [0, 0, 0], lShoulder: [-20 + kick * 0.5, 0, 60], lElbow: [-40, 0, 0], lHip: [-20 + kick, 0, 5], rHip: [-35 - kick, 0, -5], lKnee: [40, 0, 0], rKnee: [60, 0, 0], head: [10, 0, 0] }, 1) });
        giz.place(-1.75, A.lerp(0.77, 0.45, lift), A.lerp(-0.35, -1.3, Math.min(1, lift)), 0, A.lerp(-90, 0, Math.min(1, lift)), sway);
        giz.expression('shock');
      }
      const wrist = giz.worldOf('rHand');
      setYankCable(V(-1.6, 2.85, -1.15), wrist);
      const cam = C.move(c.u, { pos: [0.4, 0.45, 1.4], look: [-1.75, 1.6, -1.4], fov: 50 }, { pos: [0.2, 0.4, 1.2], look: [-1.75, 1.8, -1.4], fov: 52 });
      return C.shake(cam, c.t, tY + 0.35, 0.04);
    },
  };

  // FIX 3: medium close on the headboard – a car battery pops on, two bolts clank in, sparks
  shots.battery = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 3,
    apply: (c) => {
      resetBedroom();
      const tB = c.at('f3b', 0);
      battery.visible = c.t >= tB;
      const s = A.pop(c.t, tB, 0.45);
      battery.scale.setScalar(Math.max(0.001, s));
      battery.position.y = 1.38 + (1 - A.ease.outBounce(A.seg(c.t, tB, tB + 0.5))) * 0.6;
      bolts.forEach((b, i) => { const tb = c.at('f3b', 3) + i * 0.18; const k = A.pop(c.t, tb, 0.3); b.scale.setScalar(Math.max(0.001, k)); b.rotation.y = A.seg(c.t, tb, tb + 0.4) * 12; });
      leds.forEach((l, i) => (l.visible = c.t > c.at('f3b', 5) + i * 0.12));
      sparkFx.position.set(-1.75 + 0.17, 1.65, -2.45);
      sparkFx.userData.update(c.t - c.at('f3b', 5));
      giz.pose(idleBreath(c.T, 'thinking'));
      giz.place(-0.2, 0, -0.4, -130);
      giz.expression('determined'); giz.setGoggles(1);
      return { ...C.move(c.u, { pos: [-0.9, 1.6, 0.4], look: [-1.75, 1.3, -2.45], fov: 38 }, { pos: [-1.1, 1.5, 0.0], look: [-1.75, 1.35, -2.45], fov: 36 }), dof: 0.4 };
    },
  };

  // NICE AND CHARGED: smug in bed, phone glowing, battery LEDs on
  shots.smug = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 3,
    apply: (c) => {
      resetBedroom(); battery.visible = true; battery.scale.setScalar(1); battery.position.y = 1.38; leds.forEach((l) => (l.visible = true)); bolts.forEach((b) => b.scale.setScalar(1));
      lieOnBed({ rShoulder: [-40, 0, -10], rElbow: [-100, 0, 0], lShoulder: [-150, 0, 40], lElbow: [-100, 0, 0], head: [-15, 0, 0] });
      giz.expression('smug');
      holdPhone('rHand'); phone.rotation.set(-0.2, 0, 0);
      setPhoneScreen('100', P.batteryScreen(100, true));
      return { ...C.move(c.u, { pos: [-0.5, 1.75, 0.3], look: [-1.75, 0.8, -1.8], fov: 40 }, { pos: [-0.7, 1.6, 0.0], look: [-1.75, 0.8, -1.85], fov: 38 }), dof: 0.4 };
    },
  };

  // SAG: wide low: bed groans, headboard end sinks, legs squash, floor cracks spread
  shots.sag = {
    preset: 'indoor', set: [bedroom, gizSet], shadowSize: 4,
    apply: (c) => {
      resetBedroom(); battery.visible = true; battery.scale.setScalar(1); battery.position.y = 1.38; leds.forEach((l) => (l.visible = true));
      const tS = c.at('f3d', 3);
      const sag = A.tween(c.t, tS, tS + 0.8, 'outBack');
      bed.rotation.x = -sag * 0.06;
      bed.position.y = -sag * 0.05 + A.wobble(c.t, tS, { amp: 0.015, freq: 7, damp: 4 });
      legs.forEach((l, i) => l.scale.set(1, i < 2 ? 1 - sag * 0.7 : 1, 1));
      cracks.forEach((k, i) => { k.visible = c.t > tS + 0.2 + i * 0.12; });
      lieOnBed({ head: [-20, 0, 0] });
      giz.root.position.y += bed.position.y; giz.root.rotation.x += bed.rotation.x;
      giz.expression(c.t > tS ? 'shock' : 'smug');
      const cam = C.move(c.u, { pos: [1.0, 0.6, 1.8], look: [-1.75, 0.7, -1.5], fov: 50 }, { pos: [0.7, 0.5, 1.4], look: [-1.75, 0.65, -1.5], fov: 50 });
      return C.shake(cam, c.t, tS, 0.015, 0.8);
    },
  };

  // CRASH: downstairs, looking up – bed bursts through the ceiling, lands with dust + debris + shake
  shots.crash = {
    preset: 'indoor', set: [living, gizSet], shadowSize: 6, blur: 2,
    apply: (c) => {
      const tC = c.at('f3e', 3) - 0.25;
      const y = A.fall(c.t, tC, 3.4, { bounce: 0.18 });
      bed2.position.set(-1.0, y, -0.9);
      bed2.rotation.set(0, 0, A.wobble(c.t, tC + 0.83, { amp: 0.05, freq: 3, damp: 5 }));
      bed2.visible = true;
      giz.pose(mixPose('idle', { lShoulder: [0, 0, 120], rShoulder: [0, 0, -120], head: [-10, 0, 0] }, 1));
      giz.place(-1.0, y + 0.77, 0.15, 0, -90 + (c.t > tC + 0.8 ? 35 : 0));
      giz.expression('shock');
      debris.forEach((d, i) => { const dy = A.fall(c.t, tC + 0.05 * i, 3.3, { bounce: 0.3 }); d.position.set(d.userData.x, Math.max(0.03, dy), d.userData.z); d.rotation.set(d.userData.r * (1 - dy / 3.3), d.userData.r, 0); d.visible = c.t > tC; });
      dustBig.userData.update(c.t - (tC + 0.83), 1.4);
      lPhone.visible = false; plug.visible = false; lCable.visible = false;
      const cam = C.move(c.u, { pos: [2.6, 1.0, 3.0], look: [-1.0, 2.0, -0.9], fov: 52 }, { pos: [2.4, 0.9, 2.7], look: [-1.0, 1.2, -0.9], fov: 52 });
      return C.shake(cam, c.t, tC + 0.83, 0.09, 0.6);
    },
  };

  // FIX 4: aerial over the house – solar panels pop on in a wave (stagger by row/column)
  shots.roof = {
    preset: 'sunset', set: [town], shadowSize: 22,
    apply: (c) => {
      cTower.visible = false;
      const t0 = c.at('f4b', 1);
      panels.forEach((p) => { const s = A.pop(c.t, t0 + p.userData.order * 0.14, 0.35); p.scale.setScalar(Math.max(0.001, s)); p.visible = s > 0.001; });
      turbine.visible = false; powerLines.forEach((l) => (l.visible = false)); ourPlug.visible = false;
      houses.forEach((h) => h.userData.setLit(0)); lampHeads.forEach((l) => (l.material.emissiveIntensity = 0));
      return C.orbit(c.u, { center: [0, 5, 0], radius: 17, height: 11, a0: 55, a1: 30, fov: 45, r1: 15 });
    },
  };

  // TURBINE: rises out of the garden (outBack), blades spin up. camera cranes up with it
  shots.turbine = {
    preset: 'sunset', set: [town], shadowSize: 22,
    apply: (c) => {
      cTower.visible = false;
      panels.forEach((p) => { p.visible = true; p.scale.setScalar(1); });
      powerLines.forEach((l) => (l.visible = false)); ourPlug.visible = false;
      const t0 = c.at('f4c', 2) - 0.1;
      const rise = A.tween(c.t, t0, t0 + 0.7, 'outBack');
      turbine.visible = rise > 0.001;
      turbine.scale.set(1, Math.max(0.001, rise), 1);
      const spin = Math.max(0, c.t - t0 - 0.5);
      rotor.rotation.z = -(spin * spin * 1.4);
      return C.move(c.u, { pos: [8, 3, 14], look: [-4, 4, -3], fov: 48 }, { pos: [7, 7, 13], look: [-5, 9, -4], fov: 50 }, 'inOutCubic');
    },
  };

  // STREET: huge aerial pull-back at dusk – cables shoot to every house, windows + lamps light up in a wave
  shots.street = {
    preset: 'dusk', set: [town], shadowSize: 45,
    apply: (c) => {
      cTower.visible = false;
      panels.forEach((p) => { p.visible = true; p.scale.setScalar(1); });
      turbine.visible = true; turbine.scale.set(1, 1, 1); rotor.rotation.z = -c.T * 2.2;
      ourPlug.visible = true;
      const t0 = c.at('f4d', 2) - 0.2;
      powerLines.forEach((l) => { const u = A.tween(c.t, t0 + l.userData.dist * 0.012, t0 + 0.4 + l.userData.dist * 0.02, 'outCubic'); l.visible = u > 0; l.userData.grow(u); });
      houses.forEach((h) => { const d = Math.hypot(h.position.x, h.position.z); h.userData.setLit(A.tween(c.t, t0 + 0.35 + d * 0.025, t0 + 0.6 + d * 0.025, 'outCubic')); });
      houses[3].userData.setLit(1);
      lampHeads.forEach((l) => { const d = Math.abs(l.position.x); l.material.emissiveIntensity = 4 * A.tween(c.t, t0 + 0.5 + d * 0.02, t0 + 0.7 + d * 0.02); });
      return C.move(c.u, { pos: [10, 16, 30], look: [0, 3, 4], fov: 45 }, { pos: [16, 34, 52], look: [0, 0, 6], fov: 50 }, 'outCubic');
    },
  };

  // COMFY: aftermath – bed on the living-room floor, Gizmo sits up, thumbs up in the dust
  shots.comfy = {
    preset: 'indoor', set: [living, gizSet], shadowSize: 4,
    apply: (c) => {
      bed2.visible = true; bed2.position.set(-1.0, 0, -0.9); bed2.rotation.set(0, 0, 0);
      debris.forEach((d) => { d.visible = true; d.position.set(d.userData.x, 0.03, d.userData.z); d.rotation.set(0, d.userData.r, 0); });
      dustBig.userData.update(0.9 + c.t * 0.3, 1.4);
      lPhone.visible = false; plug.visible = false; lCable.visible = false;
      giz.pose(mixPose('sit', { y: -0.45, lHip: [-90, 0, 4], rHip: [-90, 0, -4], lKnee: [10, 0, 0], rKnee: [10, 0, 0], rShoulder: [-60, 0, -40], rElbow: [-90, 0, 0], lShoulder: [0, 0, 20] }, 1));
      giz.place(-1.0, 0.2, -1.6, 0);
      giz.expression(c.t > c.at('f3g') ? 'smug' : 'happy'); giz.setGoggles(0);
      return { ...C.move(c.u, { pos: [1.2, 1.3, 1.6], look: [-1.0, 0.9, -1.2], fov: 44 }, { pos: [0.9, 1.2, 1.2], look: [-1.0, 0.95, -1.2], fov: 42 }), dof: 0.2 };
    },
  };

  // QUEUE: dusk street – a line of neighbours with phones marches toward Gizmo's front door
  const townLit = () => {
    panels.forEach((p) => { p.visible = true; p.scale.setScalar(1); });
    turbine.visible = true; turbine.scale.set(1, 1, 1);
    powerLines.forEach((l) => { l.visible = true; l.userData.grow(1); });
    ourPlug.visible = true;
    houses.forEach((h) => h.userData.setLit(1));
    lampHeads.forEach((l) => (l.material.emissiveIntensity = 2.2));
  };
  const placeQueue = (c, mode) => {
    neighbours.forEach((n, i) => {
      let x, z, yaw, pose;
      if (mode === 'walk') { x = 14 + i * 1.6 - c.t * 1.4; z = 9.4; yaw = -90; pose = walkPose(c.t * 1.3 + i * 0.37); }
      else if (mode === 'door') { x = 1.2 + i * 0.9; z = 3.8 + i * 0.25; yaw = -110; pose = idleBreath(c.T + i, 'idle'); }
      else { x = 2.2 + (i % 3) * 0.9; z = 6.2 + Math.floor(i / 3) * 0.9; yaw = 180; pose = idleBreath(c.T + i, 'idle'); }
      n.pose(addPose(pose, { rShoulder: [-70, 0, 0], rElbow: [-60, 0, 0] }));
      n.place(x, 0.12, z, yaw);
      n.expression(['happy', 'neutral', 'grin', 'happy', 'smug', 'neutral'][i]);
      const h = n.worldOf('rHand', [0, -0.08, 0.05]);
      nbPhones[i].position.copy(h); nbPhones[i].rotation.set(-0.3, (yaw * Math.PI) / 180, 0);
    });
  };
  shots.queue = {
    preset: 'dusk', set: [town, nbSet], shadowSize: 18,
    apply: (c) => {
      townLit(); rotor.rotation.z = -c.T * 2.2; cTower.visible = false;
      placeQueue(c, 'walk');
      return C.move(c.u, { pos: [16, 1.7, 15], look: [8, 1.1, 9.4], fov: 42 }, { pos: [13, 1.6, 14], look: [5, 1.1, 9.4], fov: 42 });
    },
  };
  shots.queue2 = {
    preset: 'dusk', set: [town, nbSet, gizSet], shadowSize: 10,
    apply: (c) => {
      townLit(); rotor.rotation.z = -c.T * 2.2; cTower.visible = false;
      placeQueue(c, 'door');
      giz.pose(idleBreath(c.T, 'shrug')); giz.place(-0.8, 0.12, 3.6, 30); giz.expression('sad'); giz.setGoggles(0);
      return { ...C.move(c.u, { pos: [3.5, 1.6, 9.5], look: [0.5, 1.2, 3.6], fov: 40 }, { pos: [3.0, 1.5, 8.6], look: [0.5, 1.2, 3.6], fov: 38 }), dof: 0.15 };
    },
  };
  // TOWER: the charging tower shoots up out of the front garden (outBack), crane up
  shots.tower = {
    preset: 'dusk', set: [town, gizSet], shadowSize: 18, blur: 2,
    apply: (c) => {
      townLit(); rotor.rotation.z = -c.T * 2.2;
      const tT = c.at('g5', 3);
      const rise = A.tween(c.t, tT, tT + 0.65, 'outBack');
      cTower.visible = rise > 0.001; cTower.scale.set(1, Math.max(0.001, rise), 1);
      ticket.visible = false; waiting.visible = false; plugs.forEach((p) => (p.material.emissiveIntensity = 0));
      giz.pose(idleBreath(c.T, 'pointUp')); giz.place(3.2, 0.12, 6.4, 150); giz.expression('determined'); giz.setGoggles(1);
      return C.move(c.u, { pos: [-2, 1.5, 15], look: [4.5, 2.5, 4.3], fov: 46 }, { pos: [-3, 4.5, 15.5], look: [4.8, 5.5, 4.3], fov: 48 }, 'inOutCubic');
    },
  };
  // PLUGS: close on the tower face – 100 plugs light up in a wave, ticket machine pops
  shots.plugs = {
    preset: 'dusk', set: [town], shadowSize: 6,
    apply: (c) => {
      townLit(); cTower.visible = true; cTower.scale.set(1, 1, 1); waiting.visible = false;
      const t0 = c.at('g6', 1);
      plugs.forEach((p) => { const k = A.pop(c.t, t0 + p.userData.order, 0.3); p.scale.setScalar(Math.max(0.001, k)); p.material.emissiveIntensity = c.t > t0 + p.userData.order ? 1.6 : 0; });
      const tk = c.at('g7', 1);
      ticket.visible = c.t > tk; ticket.scale.setScalar(Math.max(0.001, A.pop(c.t, tk, 0.4)));
      return { ...C.move(c.u, { pos: [7.4, 2.4, 9.0], look: [5.0, 2.4, 5.1], fov: 40 }, { pos: [6.9, 1.6, 8.0], look: [5.6, 1.4, 5.3], fov: 40 }), dof: 0.15 };
    },
  };
  // WAITING: waiting room pops, neighbours queue and sit, Gizmo cheers in front – wide
  shots.waiting = {
    preset: 'dusk', set: [town, gizSet, nbSet], shadowSize: 14,
    apply: (c) => {
      townLit(); rotor.rotation.z = -c.T * 2.2;
      cTower.visible = true; cTower.scale.set(1, 1, 1); ticket.visible = true; ticket.scale.setScalar(1);
      plugs.forEach((p) => { p.scale.setScalar(1); p.material.emissiveIntensity = 1.6; });
      const tw = c.at('g8', 2);
      waiting.visible = c.t > tw; waiting.scale.setScalar(Math.max(0.001, A.pop(c.t, tw, 0.45)));
      placeQueue(c, 'garden');
      giz.pose(idleBreath(c.T, c.t > c.at('g9') ? 'cheer' : 'handsHips')); giz.place(4.2, 0.12, 7.2, 200); giz.expression('grin'); giz.setGoggles(1);
      return C.orbit(c.u, { center: [3.5, 2.0, 5.0], radius: 11, height: 4.5, a0: 25, a1: 5, fov: 46 });
    },
  };

  // TWIST 1: back in the rubble – close-up of the phone on the floor: 1 %. slow push-in.
  shots.twist = {
    preset: 'indoor', presetOverrides: { exposure: 0.95 }, set: [living, gizSet], shadowSize: 3,
    apply: (c) => {
      bed2.visible = true; bed2.position.set(-1.0, 0, -0.9); bed2.rotation.set(0, 0, 0);
      debris.forEach((d) => { d.visible = true; d.position.set(d.userData.x, 0.03, d.userData.z); d.rotation.set(0, d.userData.r, 0); });
      dustBig.userData.update(-1);
      lPhone.visible = true; lCable.visible = true; plug.visible = true;
      lPhone.position.set(-0.3, 0.012, 0.6); lPhone.rotation.set(-Math.PI / 2, 0, 0.3);
      giz.pose(mixPose('sit', { head: [25, 0, 0], spine: [15, 0, 0] }, 1));
      giz.place(-0.4, 0.1, 0.05, 10);
      giz.expression('sad'); giz.setGoggles(0);
      return { ...C.move(c.u, { pos: [0.3, 0.55, 1.3], look: [-0.3, 0.02, 0.6], fov: 36 }, { pos: [0.05, 0.4, 1.05], look: [-0.3, 0.02, 0.6], fov: 32 }), dof: 1.0, maxblur: 0.012 };
    },
  };

  // TWIST 2: dolly along the cable to the plug lying next to the socket (never plugged in)
  shots.twist2 = {
    preset: 'indoor', set: [living, gizSet], shadowSize: 4,
    apply: (c) => {
      bed2.visible = true; lPhone.visible = true; lCable.visible = true; plug.visible = true;
      giz.pose(mixPose('facepalm', { y: -0.0 }, 1));
      giz.place(-0.4, 0, 0.05, 40);
      giz.expression('sad');
      const k = A.ease.inOutCubic(A.seg(c.t, 0, Math.min(c.dur, 2.6)));
      const lookX = A.lerp(1.0, 3.7, k);
      return { pos: V(lookX - 0.9, 0.35, 2.1), look: V(lookX, 0.05, 1.1), fov: 34, dof: 0.6 };
    },
  };

  // OUTRO under the end card: slow orbit around the lit-up house + spinning turbine
  shots.outro = {
    preset: 'dusk', set: [town], noSubcuts: true, shadowSize: 25,
    apply: (c) => {
      cTower.visible = true; cTower.scale.set(1, 1, 1); ticket.visible = true; ticket.scale.setScalar(1); waiting.visible = true; waiting.scale.setScalar(1); plugs.forEach((p) => { p.scale.setScalar(1); p.material.emissiveIntensity = 1.6; });
      panels.forEach((p) => { p.visible = true; p.scale.setScalar(1); });
      turbine.visible = true; turbine.scale.set(1, 1, 1); rotor.rotation.z = -c.T * 2.2;
      powerLines.forEach((l) => { l.visible = true; l.userData.grow(1); });
      ourPlug.visible = true;
      houses.forEach((h) => h.userData.setLit(1));
      lampHeads.forEach((l) => (l.material.emissiveIntensity = 2.2));
      return C.orbit(c.u, { center: [0, 4, 2], radius: 22, height: 9, a0: -20, a1: 10, fov: 48 });
    },
  };

  return { sets, shots };
}
