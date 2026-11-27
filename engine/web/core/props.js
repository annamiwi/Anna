// Low-poly, soft, toy-like prop library (reference look: rounded edges, flat saturated
// colours, subtle procedural textures on big surfaces only – tiles, bricks, gravel, grass).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rand } from './anim.js';

export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0, ...o });
export const emissive = (color, intensity = 2) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.4 });

export function sh(o, cast = true, recv = true) {
  o.traverse((m) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = recv; } });
  return o;
}

export function box(w, h, d, color, r = 0.02, opts = {}) {
  const m = new THREE.Mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)) : new THREE.BoxGeometry(w, h, d), color.isMaterial ? color : mat(color, opts));
  return sh(m);
}
export function cyl(rt, rb, h, color, seg = 24, opts = {}) {
  return sh(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), color.isMaterial ? color : mat(color, opts)));
}
export function sphere(r, color, opts = {}) {
  return sh(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), color.isMaterial ? color : mat(color, opts)));
}
export function group(...kids) {
  const g = new THREE.Group();
  kids.forEach((k) => k && g.add(k));
  return g;
}
export function at(o, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
  o.position.set(x, y, z);
  o.rotation.set(rx, ry, rz);
  return o;
}

// ---------- procedural canvas textures ----------
const texCache = {};
function canvasTex(key, size, draw, repeat = [1, 1]) {
  const k = key + repeat.join('x');
  if (texCache[k]) return texCache[k];
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(...repeat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return (texCache[k] = t);
}

export function tileTex(base = '#f4f4f2', grout = '#d9d9d6', n = 8, repeat = [1, 1]) {
  return canvasTex('tile' + base + grout + n, 512, (g, s) => {
    g.fillStyle = grout; g.fillRect(0, 0, s, s);
    const c = s / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = (rand(i * 31 + j * 7) - 0.5) * 8;
      g.fillStyle = shade(base, v);
      g.fillRect(i * c + 3, j * c + 3, c - 6, c - 6);
    }
  }, repeat);
}
export function brickTex(base = '#a8402f', mortar = '#d8cfc4', repeat = [1, 1]) {
  return canvasTex('brick' + base, 512, (g, s) => {
    g.fillStyle = mortar; g.fillRect(0, 0, s, s);
    const rows = 16, bw = s / 4, bh = s / rows;
    for (let r = 0; r < rows; r++) for (let i = -1; i < 5; i++) {
      const x = i * bw + (r % 2 ? bw / 2 : 0);
      g.fillStyle = shade(base, (rand(r * 13 + i) - 0.5) * 30);
      g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 5);
    }
  }, repeat);
}
export function noiseTex(base, spread = 25, dots = 9000, size = 512, repeat = [1, 1], key = '') {
  return canvasTex('noise' + base + spread + dots + key, size, (g, s) => {
    g.fillStyle = base; g.fillRect(0, 0, s, s);
    for (let i = 0; i < dots; i++) {
      g.fillStyle = shade(base, (rand(i * 1.37) - 0.5) * spread * 2);
      const r = 1 + rand(i * 7.1) * 3;
      g.fillRect(rand(i * 3.3) * s, rand(i * 5.9) * s, r, r);
    }
  }, repeat);
}
export function plankTex(base = '#c89a6a', repeat = [1, 1]) {
  return canvasTex('plank' + base, 512, (g, s) => {
    const n = 6, w = s / n;
    for (let i = 0; i < n; i++) {
      g.fillStyle = shade(base, (rand(i * 5) - 0.5) * 30);
      g.fillRect(i * w, 0, w, s);
      g.fillStyle = shade(base, -45);
      g.fillRect(i * w, 0, 3, s);
      const off = rand(i * 9) * s;
      g.fillRect(i * w, off, w, 3);
    }
  }, repeat);
}
export function shade(hex, amt) {
  const c = new THREE.Color(hex);
  const f = (x) => Math.max(0, Math.min(255, Math.round(x * 255 + amt)));
  return `rgb(${f(c.r)},${f(c.g)},${f(c.b)})`;
}

export function texMat(tex, o = {}) {
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, ...o });
}

/** large ground plane */
export function ground(size, material, y = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), material.isMaterial ? material : mat(material, { roughness: 0.95 }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.receiveShadow = true;
  return m;
}

// ---------- reusable props ----------

/** soft blobby low-poly tree (cluster of spheres on a brown trunk), like the references */
export function tree(scale = 1, seed = 1, leaf = '#5fae45') {
  const g = new THREE.Group();
  const trunk = cyl(0.12, 0.16, 1.8, '#7a4a2a', 10);
  trunk.position.y = 0.9;
  g.add(trunk);
  const lm = mat(leaf, { roughness: 0.9 });
  const blobs = [[0, 2.3, 0, 0.9], [0.55, 2.0, 0.2, 0.65], [-0.5, 2.05, -0.1, 0.7], [0.1, 2.85, -0.1, 0.65], [-0.2, 2.2, 0.5, 0.6]];
  blobs.forEach(([x, y, z, r], i) => {
    const s = sphere(r * (0.9 + rand(seed + i) * 0.25), lm);
    s.position.set(x, y, z);
    g.add(s);
  });
  g.scale.setScalar(scale);
  return g;
}

export function hedge(len, h = 0.9, color = '#3f7d32') {
  return box(len, h, 0.8, mat(color, { roughness: 1 }), 0.25);
}

export function wheel(r = 0.4, w = 0.25, rim = '#dddddd') {
  const g = new THREE.Group();
  const tyre = sh(new THREE.Mesh(new THREE.TorusGeometry(r * 0.75, r * 0.27, 12, 28), mat('#222', { roughness: 0.9 })));
  tyre.scale.z = w / (r * 0.54);
  const hub = cyl(r * 0.5, r * 0.5, w * 0.8, rim, 20);
  hub.rotation.x = Math.PI / 2;
  const cap = cyl(r * 0.18, r * 0.18, w * 0.9, '#444', 12);
  cap.rotation.x = Math.PI / 2;
  g.add(tyre, hub, cap);
  return g; // axle along local Z: rotate g.rotation.y = PI/2 to align with X
}

/** cable along points */
export function cable(points, r = 0.02, color = '#ffffff') {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return sh(new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(16, points.length * 12), r, 8, false), mat(color, { roughness: 0.5 })));
}
/** cable whose visible length grows 0..1 (drawRange trick) */
export function growCable(points, r = 0.02, color = '#ffffff') {
  const m = cable(points, r, color);
  const total = m.geometry.index.count;
  m.userData.grow = (u) => { m.geometry.setDrawRange(0, Math.floor(total * Math.max(0, Math.min(1, u)) / 6) * 6); };
  return m;
}

/** dust puff: N grey spheres that expand + fade. call puff.update(localT) */
export function puff(n = 10, color = '#d8d2c8', size = 0.35, seed = 3) {
  const g = new THREE.Group();
  const parts = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color, roughness: 1, transparent: true, opacity: 0.9, depthWrite: false }));
    const a = rand(seed + i) * Math.PI * 2;
    m.userData.dir = new THREE.Vector3(Math.cos(a), 0.25 + rand(seed + i * 3) * 0.6, Math.sin(a));
    m.userData.s = size * (0.6 + rand(seed + i * 7) * 0.7);
    g.add(m);
    parts.push(m);
  }
  g.userData.update = (t, dur = 0.9) => {
    g.visible = t >= 0 && t < dur;
    if (!g.visible) return;
    const u = t / dur;
    for (const m of parts) {
      const k = 1 - Math.pow(1 - u, 3);
      m.position.copy(m.userData.dir).multiplyScalar(k * size * 3);
      m.scale.setScalar(m.userData.s * (0.4 + k));
      m.material.opacity = 0.85 * (1 - u);
    }
  };
  g.userData.update(-1);
  return g;
}

/** sparks: small emissive streaks flying outward */
export function sparks(n = 14, color = '#ffd66b', seed = 9) {
  const g = new THREE.Group();
  const parts = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.08, 2, 4), emissive(color, 6));
    const a = rand(seed + i) * Math.PI * 2, b = rand(seed + i * 2) * 1.2;
    m.userData.v = new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(b) + 0.3, Math.sin(a) * Math.cos(b)).multiplyScalar(2 + rand(i) * 2);
    g.add(m);
    parts.push(m);
  }
  g.userData.update = (t, dur = 0.6) => {
    g.visible = t >= 0 && t < dur;
    if (!g.visible) return;
    for (const m of parts) {
      const v = m.userData.v;
      m.position.set(v.x * t, v.y * t - 4.9 * t * t, v.z * t);
      m.lookAt(m.position.clone().add(new THREE.Vector3(v.x, v.y - 9.8 * t, v.z)));
      m.rotateX(Math.PI / 2);
      m.scale.setScalar(1 - t / dur);
    }
  };
  g.userData.update(-1);
  return g;
}

/** "speed lines" / wind streaks (used for blasts, jets, fast moves) */
export function streaks(n = 12, len = 1.2, color = '#ffffff', seed = 5) {
  const g = new THREE.Group();
  const parts = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, len), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7 }));
    m.userData.o = new THREE.Vector3((rand(seed + i) - 0.5) * 1.2, (rand(seed + i * 2) - 0.5) * 1.2, rand(seed + i * 3));
    g.add(m);
    parts.push(m);
  }
  g.userData.update = (t, speed = 6, span = 4) => {
    for (const m of parts) {
      const z = ((m.userData.o.z * span + t * speed) % span);
      m.position.set(m.userData.o.x, m.userData.o.y, z);
      m.material.opacity = 0.6 * Math.sin((z / span) * Math.PI);
    }
  };
  return g;
}

/** a simple house: walls, pitched roof, windows (emissive when `lit`), door */
export function house({ w = 6, d = 5, h = 5, wall = '#efe6da', roof = '#3d3f46', door = '#c0392b', brick = false, seed = 1 } = {}) {
  const g = new THREE.Group();
  const wallMat = brick ? texMat(brickTex('#a6503c', '#d8cfc4', [w / 2.2, h / 2.2])) : mat(wall, { roughness: 0.9 });
  const body = box(w, h, d, wallMat, 0.03);
  body.position.y = h / 2;
  g.add(body);
  // gable roof as extruded triangle
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2 - 0.3, 0); shape.lineTo(w / 2 + 0.3, 0); shape.lineTo(0, h * 0.45); shape.lineTo(-w / 2 - 0.3, 0);
  const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: d + 0.6, bevelEnabled: false });
  const roofM = sh(new THREE.Mesh(roofGeo, mat(roof, { roughness: 0.85 })));
  roofM.position.set(0, h, -d / 2 - 0.3);
  g.add(roofM);
  g.userData.windows = [];
  const winLit = new THREE.MeshStandardMaterial({ color: '#2b2f3a', emissive: '#ffd99a', emissiveIntensity: 0, roughness: 0.3 });
  const cols = Math.max(2, Math.floor(w / 1.8));
  for (let fl = 0; fl < 2; fl++) for (let i = 0; i < cols; i++) {
    const x = -w / 2 + (w / cols) * (i + 0.5);
    if (fl === 0 && i === Math.floor(cols / 2)) continue;
    const wm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.06), winLit.clone());
    wm.position.set(x, 1.4 + fl * 2.1, d / 2 + 0.02);
    const frame = box(1.05, 1.25, 0.04, '#ffffff', 0.01);
    frame.position.set(x, 1.4 + fl * 2.1, d / 2 + 0.005);
    g.add(frame, wm);
    g.userData.windows.push(wm);
  }
  const dr = box(0.95, 2.0, 0.08, door, 0.02);
  dr.position.set(-w / 2 + (w / cols) * (Math.floor(cols / 2) + 0.5), 1.0, d / 2 + 0.02);
  g.add(dr);
  g.userData.roofHeight = h;
  g.userData.setLit = (u) => g.userData.windows.forEach((m) => (m.material.emissiveIntensity = u * 1.6));
  return g;
}

/** phone with a live screen (canvas) – setScreen(fn(ctx,w,h)) */
export function phone(color = '#1d1f24') {
  const g = new THREE.Group();
  const body = box(0.075, 0.15, 0.009, color, 0.008);
  g.add(body);
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.137), new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.55, roughness: 0.25 }));
  scr.position.z = 0.0051;
  g.add(scr);
  g.userData.setScreen = (fn) => { const x = c.getContext('2d'); fn(x, 256, 512); tex.needsUpdate = true; };
  return g;
}

/** draw a battery-percentage screen */
export function batteryScreen(pct, charging = false) {
  return (x, w, h) => {
    x.fillStyle = '#10131a'; x.fillRect(0, 0, w, h);
    const col = pct <= 10 ? '#ff3b30' : pct < 40 ? '#ffcc00' : '#34c759';
    x.strokeStyle = '#ffffff'; x.lineWidth = 10;
    x.strokeRect(58, 150, 140, 240);
    x.fillStyle = '#ffffff'; x.fillRect(103, 130, 50, 20);
    const fh = Math.max(8, 220 * pct / 100);
    x.fillStyle = col; x.fillRect(68, 380 - fh, 120, fh);
    x.fillStyle = '#ffffff'; x.font = 'bold 64px Inter, sans-serif'; x.textAlign = 'center';
    x.fillText(pct + '%', w / 2, 470);
    if (charging) { x.font = 'bold 90px sans-serif'; x.fillText('⚡', w / 2, 300); }
  };
}

/** label/sign/billboard plane with canvas text */
export function sign(text, { w = 2, h = 0.5, bg = '#1f4e8c', fg = '#ffffff', font = '800 120px Inter', border = '#f2c230' } = {}) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = Math.round(1024 * h / w);
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
  if (border) { x.strokeStyle = border; x.lineWidth = 18; x.strokeRect(9, 9, c.width - 18, c.height - 18); }
  x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, c.width / 2, c.height / 2 + 6, c.width - 60);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return sh(new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.06, 2, 0.02), [mat(bg), mat(bg), mat(bg), mat(bg), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }), mat(bg)]));
}

/** fake volumetric light cone (additive), like the torch/floodlight beams in the night reference */
export function beam(length = 6, radius = 1.2, color = '#fff6d8', opacity = 0.22) {
  const geo = new THREE.ConeGeometry(radius, length, 32, 1, true);
  geo.translate(0, -length / 2, 0);
  geo.rotateX(-Math.PI / 2); // tip at origin, opening toward -Z... we want +Z
  geo.rotateY(Math.PI);
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { col: { value: new THREE.Color(color) }, op: { value: opacity }, len: { value: length } },
    vertexShader: 'varying float d; varying vec3 vN; varying vec3 vV; uniform float len; void main(){ d = position.z/len; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 col; uniform float op; varying float d; varying vec3 vN; varying vec3 vV; void main(){ float rim = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(col, op*(1.0-d)*rim); }',
  }));
  return m;
}
