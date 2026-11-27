// Renderer, post-processing and lighting presets that reproduce the reference look:
// soft "Eevee-like" sun shadows, ambient occlusion, gentle bloom on lights,
// filmic tone mapping, pastel sunset sky, shallow depth of field on close-ups.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const W = 1080, H = 1920;

export const PRESETS = {
  // warm late-afternoon: pink horizon -> lavender zenith (park / car-park references)
  sunset: {
    skyTop: '#b8a9cc', skyMid: '#e9c3c6', skyBottom: '#f6d2b8', fog: '#e6cfd0', fogNear: 40, fogFar: 160,
    sun: '#fff0e0', sunI: 2.6, sunDir: [-0.55, 0.75, 0.45], hemiSky: '#e8e4ff', hemiGround: '#6f7a58', hemiI: 1.25,
    exposure: 1.0,
  },
  // neutral bright daylight
  day: {
    skyTop: '#8fc0ec', skyMid: '#bfe0f5', skyBottom: '#e6f2f7', fog: '#d6e8f2', fogNear: 50, fogFar: 200,
    sun: '#fffaf0', sunI: 2.8, sunDir: [-0.45, 0.85, 0.35], hemiSky: '#e9f3ff', hemiGround: '#717a63', hemiI: 1.2,
    exposure: 1.0,
  },
  // interior: soft, almost shadowless, bright white key (bathroom reference)
  indoor: {
    skyTop: '#f4efe9', skyMid: '#f4efe9', skyBottom: '#f4efe9', fog: '#f4efe9', fogNear: 60, fogFar: 200,
    sun: '#fff6ec', sunI: 1.9, sunDir: [-0.35, 0.9, 0.55], hemiSky: '#ffffff', hemiGround: '#c9c0b8', hemiI: 2.0,
    exposure: 1.1,
  },
  // blue hour: sky still warm at the horizon, scene cooling down, windows start to glow
  dusk: {
    skyTop: '#3b4a7a', skyMid: '#a98bb0', skyBottom: '#f0b48e', fog: '#8e86a8', fogNear: 40, fogFar: 170,
    sun: '#ffc7a0', sunI: 1.1, sunDir: [-0.7, 0.35, 0.4], hemiSky: '#9aa3d6', hemiGround: '#3a3f4f', hemiI: 0.9,
    exposure: 1.0,
  },
  // dusk / night: deep blue ambience, warm emissive windows, bloom does the light-glow (night references)
  night: {
    skyTop: '#0d1530', skyMid: '#1b2748', skyBottom: '#2a3658', fog: '#1a2340', fogNear: 25, fogFar: 120,
    sun: '#9fb4ff', sunI: 0.55, sunDir: [-0.4, 0.8, 0.3], hemiSky: '#4a5d99', hemiGround: '#151a26', hemiI: 0.55,
    exposure: 1.0,
  },
};

export class World {
  constructor(canvas) {
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }));
    r.setPixelRatio(1);
    r.setSize(W, H, false);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.NeutralToneMapping; // keeps the saturated toy colours, soft highlight roll-off
    r.outputColorSpace = THREE.SRGBColorSpace;

    const s = (this.scene = new THREE.Scene());
    this.camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 600);

    // sky dome with 3-stop vertical gradient
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, bot: { value: new THREE.Color() } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} ',
      fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP;
        void main(){ float h = vP.y; vec3 c = h<0.08 ? mix(bot, mid, smoothstep(-0.05,0.08,h)) : mix(mid, top, smoothstep(0.08,0.6,h));
        gl_FragColor = vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), this.skyMat);
    this.sky.renderOrder = -10;
    s.add(this.sky);

    this.hemi = new THREE.HemisphereLight('#fff', '#888', 1);
    s.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff', 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.02;
    this.sun.shadow.radius = 5;
    s.add(this.sun, this.sun.target);
    s.fog = new THREE.Fog('#fff', 50, 200);

    // post chain
    const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
    const c = (this.composer = new EffectComposer(r, rt));
    c.setPixelRatio(1);
    c.setSize(W, H);
    this.renderPass = new RenderPass(s, this.camera);
    c.addPass(this.renderPass);
    // AO at quarter resolution: ~4x cheaper on the CPU rasteriser, visually identical after the denoise blur
    this.gtao = new GTAOPass(s, this.camera, W / 4, H / 4);
    this.gtao.updateGtaoMaterial({ radius: 0.5, distanceExponent: 1.5, thickness: 1.5, scale: 1.0, samples: 8 });
    this.gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 4, rings: 2, samples: 6 });
    this.gtao.blendIntensity = 0.85;
    c.addPass(this.gtao);
    this.bokeh = new BokehPass(s, this.camera, { focus: 3, aperture: 0.0, maxblur: 0.008 });
    c.addPass(this.bokeh);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(W / 4, H / 4), 0.22, 0.55, 0.92);
    c.addPass(this.bloom);
    c.addPass(new OutputPass());

    this.preset('sunset');
  }

  preset(name, overrides = {}) {
    const p = { ...PRESETS[name], ...overrides };
    this.presetName = name;
    this.skyMat.uniforms.top.value.set(p.skyTop);
    this.skyMat.uniforms.mid.value.set(p.skyMid);
    this.skyMat.uniforms.bot.value.set(p.skyBottom);
    this.scene.fog.color.set(p.fog);
    this.scene.fog.near = p.fogNear;
    this.scene.fog.far = p.fogFar;
    this.sun.color.set(p.sun);
    this.sun.intensity = p.sunI;
    this.sunDir = new THREE.Vector3(...p.sunDir).normalize();
    this.hemi.color.set(p.hemiSky);
    this.hemi.groundColor.set(p.hemiGround);
    this.hemi.intensity = p.hemiI;
    this.renderer.toneMappingExposure = p.exposure;
    this.bloom.threshold = p.bloomThreshold ?? (name === 'night' || name === 'dusk' ? 0.6 : 0.92);
    this.bloom.strength = p.bloomStrength ?? (name === 'night' ? 0.75 : name === 'dusk' ? 0.5 : 0.22);
    this.bloom.enabled = p.bloom ?? (name === 'night' || name === 'dusk');
  }

  /** keep the sun's shadow frustum tight around the action for crisp soft shadows */
  shadowFocus(center, size = 12) {
    const c = new THREE.Vector3(...(center.x !== undefined ? [center.x, center.y, center.z] : center));
    this.sun.position.copy(c).addScaledVector(this.sunDir, 40);
    this.sun.target.position.copy(c);
    const cam = this.sun.shadow.camera;
    cam.left = -size; cam.right = size; cam.top = size; cam.bottom = -size;
    cam.near = 1; cam.far = 120;
    cam.updateProjectionMatrix();
    this.sun.shadow.radius = Math.max(2, 60 / size); // keep penumbra size roughly constant in world units
  }

  /** depth of field: aperture 0 = off. Close-ups ~0.012-0.02, mediums ~0.004 */
  dof(focusDist, aperture = 0, maxblur = 0.008) {
    this.bokeh.enabled = aperture > 0;
    this.bokeh.uniforms.focus.value = focusDist;
    this.bokeh.uniforms.aperture.value = aperture * 0.01;
    this.bokeh.uniforms.maxblur.value = maxblur;
  }

  render() {
    this.composer.render();
  }
}
