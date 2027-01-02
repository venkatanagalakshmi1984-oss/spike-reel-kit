// World kit: renderer + post, sky/lighting (day/night), city blocks, roads, props, cars, stickman cards.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import * as mu from 'three/addons/utils/BufferGeometryUtils.js';
import * as T from './tex.js';

export const W = 1080, H = 1920;

// ---------- renderer / post ----------
export function makeStage({ night = false, aoScale = 1 } = {}) { // aoScale .5 = ambient occlusion at half size: looks the same, renders about twice as fast
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(W, H);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = night ? 0.9 : 0.82;
  document.getElementById('stage').appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, W / H, 0.4, 1600);

  // Sky + environment
  const sky = new Sky(); sky.scale.setScalar(4000);
  const u = sky.material.uniforms;
  u.turbidity.value = night ? 0.4 : 2.2; u.rayleigh.value = night ? 0.15 : 1.4; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.8;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(night ? 95 : 52), THREE.MathUtils.degToRad(-58));
  u.sunPosition.value.copy(sunDir);
  scene.add(sky);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); const sky2 = sky.clone(); envScene.add(sky2);
  if (night) { scene.background = new THREE.Color('#0b1430'); envScene.background = new THREE.Color('#1a2a5a'); scene.remove(sky); }
  scene.environment = pmrem.fromScene(envScene, 0.02).texture;
  scene.environmentIntensity = night ? 0.04 : 0.07;
  if (!night) scene.fog = new THREE.Fog('#bcd3ec', 220, 900); else scene.fog = new THREE.Fog('#0d1838', 80, 420);

  // Lights
  const hemi = new THREE.HemisphereLight(night ? '#3a5bb0' : '#a9c8f0', night ? '#141018' : '#6e655a', night ? 0.5 : 0.85); scene.add(hemi);
  const sun = new THREE.DirectionalLight(night ? '#8fb0ff' : '#fff1dc', night ? 0.6 : 3.0);
  sun.position.copy(sunDir.clone().multiplyScalar(300)); if (night) sun.position.set(-120, 220, 80);
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.09; sun.shadow.radius = 3;
  const sc = sun.shadow.camera; sc.left = -90; sc.right = 90; sc.top = 90; sc.bottom = -90; sc.near = 1; sc.far = 800;
  scene.add(sun, sun.target);
  if (window.DBG?.noamb) { hemi.intensity = 0; scene.environmentIntensity = 0; }

  // Post
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, W, H); ao.blendIntensity = 0.75; ao.updateGtaoMaterial({ radius: 1.2, distanceExponent: 1.5, thickness: 1.5, scale: 1.0 });
  // GTAO's depth/normal pre-pass ignores alphaTest, so 2D cards would show as dark rectangles: hide them for that pass.
  const aoRender = ao.render.bind(ao);
  ao.render = (...a) => { const hidden = []; scene.traverse(o => { if (o.userData.billboard && o.visible) { o.visible = false; hidden.push(o); } }); aoRender(...a); hidden.forEach(o => o.visible = true); };
  if (!window.DBG?.noao) { composer.addPass(ao); if (aoScale !== 1) ao.setSize(Math.round(W * aoScale), Math.round(H * aoScale)); }
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), night ? 0.8 : 0.3, 0.45, night ? 1.2 : 1.6); if (!window.DBG?.nobloom) composer.addPass(bloom);
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, sat: { value: night ? 1.05 : 1.12 }, vig: { value: 0.28 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float sat, vig; varying vec2 vUv;
      void main(){ vec4 c=texture2D(tDiffuse,vUv); float l=dot(c.rgb,vec3(.299,.587,.114)); c.rgb=mix(vec3(l),c.rgb,sat);
      vec2 d=vUv-.5; d.x*=0.75; c.rgb*=1.-vig*smoothstep(.25,.85,length(d)*1.4); gl_FragColor=c; }`
  });
  composer.addPass(grade);
  composer.addPass(new OutputPass());

  return { renderer, scene, camera, composer, sun, hemi, night, render: () => composer.render() };
}

// keep the shadow frustum centred where the camera looks
export function followShadow(stage, target) {
  const { sun } = stage; const off = sun.position.clone().sub(sun.target.position);
  sun.target.position.copy(target); sun.position.copy(target).add(off); sun.target.updateMatrixWorld();
}

// ---------- helpers ----------
const std = (o) => new THREE.MeshStandardMaterial(o);
function boxUV(geo, sx, sy, sz, bay = 4, floor = 3.6) {
  // scale UVs so a module texture repeats per bay (x/z) and floor (y)
  const uv = geo.attributes.uv; const n = geo.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i));
    const u = uv.getX(i), v = uv.getY(i);
    if (ny > .5) uv.setXY(i, u * sx / 6, v * sz / 6);
    else uv.setXY(i, u * (nx > .5 ? sz : sx) / bay, v * sy / floor);
  }
  uv.needsUpdate = true; return geo;
}
function shadowAll(o) { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; }

// ---------- buildings ----------
const PALETTE = [
  { wall: '#a8442f', style: 'brick' }, { wall: '#c4683f', style: 'brick' }, { wall: '#8e3a2c', style: 'brick' },
  { wall: '#1fae96', style: 'paint', frame: '#f3f0e6' }, { wall: '#e6dcc6', style: 'stone', frame: '#7a6a55' },
  { wall: '#d98a55', style: 'brick' }, { wall: '#9fb6c9', style: 'stone', frame: '#ffffff' }
];
const modCache = new Map();
function facadeMat(p, night) {
  const key = JSON.stringify(p) + night; if (modCache.has(key)) return modCache.get(key).clone();
  const m = T.facadeModule(p);
  const mat = std({ map: m.map, roughness: 0.85, metalness: 0.0, emissiveMap: night ? m.emissive : null, emissive: night ? new THREE.Color('#ffffff') : new THREE.Color(0), emissiveIntensity: night ? 1.6 : 0 });
  modCache.set(key, mat); return mat.clone();
}

export function building({ x = 0, z = 0, w = 16, d = 14, floors = 5, p = null, glass = false, night = false, shop = true, awning = null, name = null, rooftop = true } = {}) {
  const g = new THREE.Group(); const fh = 3.6; const h = floors * fh;
  p = p || T.pick(PALETTE);
  let mat;
  if (glass) mat = new THREE.MeshPhysicalMaterial({ map: T.curtainWall({}), metalness: 0.6, roughness: 0.12, envMapIntensity: 1.4 });
  else mat = facadeMat(p, night);
  const body = new THREE.Mesh(boxUV(new THREE.BoxGeometry(w, h, d), w, h, d, glass ? 4 : 4, glass ? 4 : fh), mat);
  body.position.y = h / 2; g.add(body);
  // parapet + cornice
  const corn = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.6, d + 0.6), std({ color: glass ? '#d0d4d8' : '#e8e1d2', roughness: .7 }));
  corn.position.y = h + 0.3; g.add(corn);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w - .4, .1, d - .4), std({ map: T.roofTex(), roughness: .95 })); roof.position.y = h + .62; g.add(roof);
  if (rooftop && !glass) {
    if (T.rand() < .5) { // water tower
      const wt = new THREE.Group(); const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 2.6, 18), std({ color: '#7a5434', roughness: .9 })); tank.position.y = 3.4;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1, 18), std({ color: '#5a4030' })); cap.position.y = 5.2;
      for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 2.2), std({ color: '#333' })); l.position.set(Math.cos(i * 1.57) * 1, 1.1, Math.sin(i * 1.57) * 1); wt.add(l); }
      wt.add(tank, cap); wt.position.set((T.rand() - .5) * w * .5, h + .6, (T.rand() - .5) * d * .5); g.add(wt);
    }
    for (let i = 0; i < 3; i++) { const ac = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, 1.2), std({ color: '#c9c9c4', roughness: .6, metalness: .3 })); ac.position.set((T.rand() - .5) * (w - 3), h + 1.1, (T.rand() - .5) * (d - 3)); g.add(ac); }
  }
  if (shop && !glass) { // ground floor storefront band (front face = +z)
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(w - 1, fh - .2), std({ map: T.shopfront(), roughness: .4, metalness: .1, emissive: night ? '#ffcf8a' : '#000', emissiveIntensity: night ? .35 : 0 }));
    sf.material.polygonOffset = true; sf.material.polygonOffsetFactor = -2; sf.material.polygonOffsetUnits = -2; sf.position.set(0, fh / 2, d / 2 + 0.06); g.add(sf);
    if (awning) {
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.4, 1.6), std({ map: T.awningTex(awning), side: THREE.DoubleSide, roughness: .8 }));
      aw.rotation.x = -Math.PI / 2 + 0.55; aw.position.set(0, fh - .1, d / 2 + .65); g.add(aw);
    }
  }
  if (name) {
    const t = T.letteringTex(name, { color: '#2a2016', font: '800 58px Archivo' });
    const lt = new THREE.Mesh(new THREE.PlaneGeometry(w * .95, w * .95 * 96 / 2048), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .5, metalness: .4 }));
    lt.material.polygonOffset = true; lt.material.polygonOffsetFactor = -3; lt.material.polygonOffsetUnits = -3; lt.position.set(0, h - .9, d / 2 + 0.1); g.add(lt);
  }
  g.position.set(x, 0, z); shadowAll(g); g.userData.h = h; return g;
}

// ---------- ground: blocks, roads, sidewalks ----------
export function cityGrid(stage, { blocks = 3, block = 44, road = 14, night = false, skipBlocks = [], seed = 1 } = {}) {
  const { scene } = stage; const grp = new THREE.Group();
  const pitch = block + road; const half = (blocks * pitch) / 2;
  const asph = T.asphalt(); const asphNo = T.asphalt({ lanes: false }); const pave = T.pavement(); const cw = T.crosswalk();
  // base ground
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), std({ map: asphNo, roughness: .95 }));
  ground.material.map = asphNo.clone(); ground.material.map.repeat.set(200, 200); ground.material.map.needsUpdate = true;
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; grp.add(ground);
  const roads = [];
  for (let i = 0; i <= blocks; i++) {
    const c = -half + i * pitch - road / 2 + road / 2; // road centre lines at -half + i*pitch
    for (const axis of ['x', 'z']) {
      const len = blocks * pitch + 400; const t = asph.clone(); t.repeat.set(1, len / 16); t.needsUpdate = true;
      const r = new THREE.Mesh(new THREE.PlaneGeometry(road, len), std({ map: t, roughness: .9 }));
      r.rotation.x = -Math.PI / 2; if (axis === 'x') r.rotation.z = Math.PI / 2;
      r.material.polygonOffset = true; r.material.polygonOffsetFactor = -1; r.material.polygonOffsetUnits = -1; r.position.set(axis === 'z' ? c : 0, 0.03, axis === 'x' ? c : 0); r.receiveShadow = true; grp.add(r); roads.push({ axis, c });
    }
  }
  // crosswalk + intersections
  for (let i = 0; i <= blocks; i++) for (let j = 0; j <= blocks; j++) {
    const cx = -half + i * pitch, cz = -half + j * pitch;
    const sq = new THREE.Mesh(new THREE.PlaneGeometry(road, road), std({ map: asphNo, roughness: .9 })); sq.rotation.x = -Math.PI / 2; sq.material.polygonOffset = true; sq.material.polygonOffsetFactor = -2; sq.material.polygonOffsetUnits = -2; sq.position.set(cx, 0.06, cz); sq.receiveShadow = true; grp.add(sq);
    for (const [dx, dz, rot] of [[0, road / 2 + 2, 0], [0, -road / 2 - 2, 0], [road / 2 + 2, 0, Math.PI / 2], [-road / 2 - 2, 0, Math.PI / 2]]) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(road, 3.2), std({ map: cw, roughness: .85 })); c.rotation.x = -Math.PI / 2; c.rotation.z = rot; c.material.polygonOffset = true; c.material.polygonOffsetFactor = -3; c.material.polygonOffsetUnits = -3; c.position.set(cx + dx, 0.09, cz + dz); c.receiveShadow = true; grp.add(c);
    }
  }
  // blocks with sidewalks and buildings
  const lots = [];
  for (let i = 0; i < blocks; i++) for (let j = 0; j < blocks; j++) {
    const bx = -half + i * pitch + pitch / 2, bz = -half + j * pitch + pitch / 2;
    const pt = pave.clone(); pt.repeat.set(block / 2, block / 2); pt.needsUpdate = true;
    const sw = new THREE.Mesh(new THREE.BoxGeometry(block, .18, block), [std({ color: '#b9b6b0' }), std({ color: '#b9b6b0' }), std({ map: pt, roughness: .9 }), std({ color: '#b9b6b0' }), std({ color: '#b9b6b0' }), std({ color: '#b9b6b0' })]);
    sw.position.set(bx, .09, bz); sw.receiveShadow = true; grp.add(sw);
    lots.push({ i, j, x: bx, z: bz });
  }
  scene.add(grp);
  return { grp, lots, pitch, half, block, road, roadCentres: Array.from({ length: blocks + 1 }, (_, i) => -half + i * pitch) };
}

// Footprint registry: no two buildings may overlap (overlapping coplanar walls = flickering z-fighting).
export const FOOT = [];
export function claim(x, z, w, d, ry = 0) {
  const q = Math.abs(Math.sin(ry)) > .5; const hw = (q ? d : w) / 2, hd = (q ? w : d) / 2;
  const r = { x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd };
  if (FOOT.some(o => r.x0 < o.x1 - .05 && r.x1 > o.x0 + .05 && r.z0 < o.z1 - .05 && r.z1 > o.z0 + .05)) return false;
  FOOT.push(r); return true;
}

// fill a block with a perimeter of buildings facing outwards (corners only once, no overlaps)
export function fillBlock(scene, lot, block, { night = false, tall = false, glassChance = .15, skip = [] } = {}) {
  const inset = 3.2; const side = block - inset * 2; const grp = new THREE.Group(); const D = 12;
  const faces = [{ ry: 0, dx: 0, dz: 1 }, { ry: Math.PI, dx: 0, dz: -1 }, { ry: Math.PI / 2, dx: 1, dz: 0 }, { ry: -Math.PI / 2, dx: -1, dz: 0 }];
  faces.forEach((f, fi) => {
    if (skip.includes(fi)) return;
    const lo = fi < 2 ? -side / 2 : -side / 2 + D + .2, hi = fi < 2 ? side / 2 : side / 2 - D - .2;
    let s = lo; while (s < hi - 6) {
      const w = Math.min(hi - s, 10 + Math.floor(T.rand() * 3) * 4);
      const back = T.rand() * .35; // small setbacks so neighbouring facades never share a plane
      const glass = T.rand() < glassChance; const floors = glass ? 12 + Math.floor(T.rand() * 14) : (tall ? 6 : 3) + Math.floor(T.rand() * 4);
      const along = s + w / 2; const out = side / 2 - D / 2 - back;
      const x = lot.x + f.dx * out + (f.dz !== 0 ? along : 0) * (f.dz > 0 ? 1 : -1);
      const z = lot.z + f.dz * out + (f.dx !== 0 ? along : 0) * (f.dx > 0 ? -1 : 1);
      if (claim(x, z, w, D, f.ry)) {
        const b = building({ w, d: D, floors, glass, night, awning: T.rand() < .5 ? T.pick([['#c8202a', '#f4f1ea'], ['#178a4a', '#f4f1ea'], ['#e08a1e', '#f4f1ea']]) : null });
        b.position.set(x, 0, z); b.rotation.y = f.ry; grp.add(b);
      }
      s += w + .3;
    }
  });
  scene.add(grp); return grp;
}
// ---------- props ----------
export function streetLamp({ night = false } = {}) {
  const g = new THREE.Group(); const m = std({ color: '#2b2f33', metalness: .6, roughness: .4 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.09, .13, 6.5, 10), m); pole.position.y = 3.25;
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2), m); arm.rotation.z = Math.PI / 2; arm.position.set(1, 6.4, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(.8, .18, .4), m); head.position.set(1.9, 6.3, 0);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(.6, .06, .3), std({ color: '#fff', emissive: '#ffd59a', emissiveIntensity: night ? 8 : 0.2 })); bulb.position.set(1.9, 6.2, 0);
  g.add(pole, arm, head, bulb);
  if (night) { const L = new THREE.PointLight('#ffc27a', 40, 16, 2); L.position.set(1.9, 6, 0); g.add(L); }
  return shadowAll(g);
}

export function trafficLight(state = 'green') {
  const g = new THREE.Group(); const m = std({ color: '#2a2a2a', metalness: .5, roughness: .5 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.1, .12, 5.5), m); pole.position.y = 2.75;
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 5), m); arm.rotation.z = Math.PI / 2; arm.position.set(2.5, 5.3, 0);
  const box = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.4, .45), std({ color: '#e0b020', roughness: .6 })); box.position.set(4.6, 4.7, 0);
  g.add(pole, arm, box);
  const lights = {};
  ['red', 'yellow', 'green'].forEach((c, i) => {
    const on = c === state; const col = { red: '#ff2a1a', yellow: '#ffb000', green: '#22ff66' }[c];
    const l = new THREE.Mesh(new THREE.CircleGeometry(.16, 16), std({ color: on ? col : '#222', emissive: col, emissiveIntensity: on ? 6 : 0 }));
    l.position.set(4.6, 5.15 - i * .45, .231); g.add(l); lights[c] = l;
  });
  g.userData.lights = lights; return shadowAll(g);
}

export function tree() {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 2.6, 8), std({ color: '#5b4230', roughness: 1 })); trunk.position.y = 1.3; g.add(trunk);
  const leafM = std({ color: '#3f7a2a', roughness: .85 });
  for (let i = 0; i < 6; i++) {
    const geo = new THREE.IcosahedronGeometry(.9 + T.rand() * .6, 3); const p = geo.attributes.position;
    const ph = T.rand() * 9; for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); const d = 1 + .13 * Math.sin(x * 4.1 + ph) * Math.sin(y * 3.7 + ph) + .08 * Math.sin(z * 5.3 - ph); p.setXYZ(k, x * d, y * d, z * d); }
    geo.computeVertexNormals();
    const s = new THREE.Mesh(geo, leafM.clone()); s.material.color.offsetHSL((T.rand() - .5) * .04, 0, (T.rand() - .5) * .08);
    s.position.set((T.rand() - .5) * 1.8, 3 + T.rand() * 1.4, (T.rand() - .5) * 1.8); g.add(s);
  }
  return shadowAll(g);
}

export function stopSign() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.6), std({ color: '#bfc3c7', metalness: .7, roughness: .3 })); pole.position.y = 1.3;
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; x.lineTo(128 + 126 * Math.cos(a), 128 + 126 * Math.sin(a)); } x.fill();
  x.fillStyle = '#c8141e'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; x.lineTo(128 + 114 * Math.cos(a), 128 + 114 * Math.sin(a)); } x.fill();
  x.fillStyle = '#fff'; x.font = '900 74px Montserrat'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('STOP', 128, 134);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), std({ map: t, transparent: true, alphaTest: .5, side: THREE.DoubleSide, roughness: .35 })); s.position.y = 2.5;
  g.add(pole, s); return shadowAll(g);
}

// ---------- car ----------
export function car({ color = '#b3122a', taxi = false, night = false, open = false } = {}) {
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color: taxi ? '#ffcc12' : color, metalness: .35, roughness: .32, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.3 });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#16202c', metalness: .2, roughness: .05, transparent: true, opacity: .72, envMapIntensity: 2 });
  const trim = std({ color: '#151515', roughness: .6 });
  // lower body profile (x = length, y = height), extruded across width
  const L = 4.6, Wd = 1.86;
  const s = new THREE.Shape();
  s.moveTo(-2.3, .32); s.lineTo(-2.3, .78); s.quadraticCurveTo(-2.28, .95, -2.0, .98); s.lineTo(-.9, 1.02); s.lineTo(1.2, 1.02);
  s.quadraticCurveTo(2.2, .98, 2.3, .78); s.lineTo(2.3, .36); s.quadraticCurveTo(2.25, .28, 2.0, .28);
  s.lineTo(1.85, .28); s.absarc(1.42, .36, .43, 0, Math.PI, false); s.lineTo(-1.0, .28); s.absarc(-1.43, .36, .43, 0, Math.PI, false); s.lineTo(-2.2, .28);
  const EX = { bevelEnabled: true, bevelThickness: .08, bevelSize: .07, bevelSegments: 4, curveSegments: 18 };
  if (!open) {
    const body = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: Wd - .16, ...EX }), paint);
    body.geometry.translate(0, 0, -(Wd - .16) / 2); g.add(body);
  } else {
    // open tub: two full-profile door walls + a centre section cut down to a cabin floor, so seats/dash/driver show
    [-1, 1].forEach(sd => { const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .1, ...EX }), paint); wall.geometry.translate(0, 0, -.05); wall.position.z = sd * (Wd / 2 - .16); g.add(wall); });
    const c2 = new THREE.Shape();
    c2.moveTo(-2.3, .32); c2.lineTo(-2.3, .78); c2.quadraticCurveTo(-2.28, .95, -2.0, .98); c2.lineTo(-1.1, 1.02); c2.lineTo(-1.1, .42); c2.lineTo(.72, .42); c2.lineTo(.72, 1.02); c2.lineTo(1.2, 1.02);
    c2.quadraticCurveTo(2.2, .98, 2.3, .78); c2.lineTo(2.3, .36); c2.quadraticCurveTo(2.25, .28, 2.0, .28);
    c2.lineTo(1.85, .28); c2.absarc(1.42, .36, .43, 0, Math.PI, false); c2.lineTo(-1.0, .28); c2.absarc(-1.43, .36, .43, 0, Math.PI, false); c2.lineTo(-2.2, .28);
    const mid = new THREE.Mesh(new THREE.ExtrudeGeometry(c2, { depth: Wd - .5, ...EX }), paint); mid.geometry.translate(0, 0, -(Wd - .5) / 2); g.add(mid);
    const carpet = new THREE.Mesh(new THREE.BoxGeometry(1.8, .02, Wd - .3), std({ color: '#26201d', roughness: 1 })); carpet.position.set(-.19, .5, 0); g.add(carpet);
  }
  // greenhouse
  const c = new THREE.Shape();
  c.moveTo(-1.55, 1.0); c.lineTo(-1.05, 1.5); c.quadraticCurveTo(-.9, 1.56, -.6, 1.56); c.lineTo(.55, 1.56); c.quadraticCurveTo(.8, 1.55, .95, 1.45); c.lineTo(1.45, 1.0);
  const cab = new THREE.Mesh(new THREE.ExtrudeGeometry(c, { depth: Wd - .5, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 3 }), glass);
  cab.geometry.translate(0, 0, -(Wd - .5) / 2); g.add(cab);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.25, .06, Wd - .42), paint); roof.position.set(-.02, 1.6, 0); g.add(roof);
  // pillars
  [[-1.3, 1.26, -.78], [1.2, 1.23, .84]].forEach(([x, y, r]) => { [-1, 1].forEach(sd => { const p = new THREE.Mesh(new THREE.BoxGeometry(.08, .7, .06), paint); p.position.set(x, y, sd * (Wd / 2 - .22)); p.rotation.z = r; g.add(p); }); });
  // wheels
  const tyre = std({ color: '#141414', roughness: .9 }); const rim = std({ color: '#c8ccd0', metalness: .9, roughness: .25 });
  [[1.42, 1], [1.42, -1], [-1.43, 1], [-1.43, -1]].forEach(([x, sd]) => {
    const w = new THREE.Group();
    const t = new THREE.Mesh(new THREE.CylinderGeometry(.37, .37, .26, 28), tyre); t.rotation.x = Math.PI / 2; w.add(t);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .27, 24), rim); r.rotation.x = Math.PI / 2; w.add(r);
    w.position.set(x, .37, sd * (Wd / 2 - .1)); g.add(w); (g.userData.wheels ||= []).push(w);
  });
  // lights + grille + bumpers
  const head = std({ color: '#fff', emissive: '#e8f4ff', emissiveIntensity: night ? 6 : 1.2 });
  const tail = std({ color: '#600', emissive: '#ff1a1a', emissiveIntensity: night ? 4 : 1.2 });
  [-1, 1].forEach(sd => {
    const h = new THREE.Mesh(new THREE.BoxGeometry(.06, .08, .5), head); h.position.set(2.37, .82, sd * .6); g.add(h);
    const t = new THREE.Mesh(new THREE.BoxGeometry(.06, .1, .45), tail); t.position.set(-2.37, .84, sd * .62); g.add(t);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(.18, .12, .18), paint); mirror.position.set(.95, 1.08, sd * (Wd / 2 + .06)); g.add(mirror);
  });
  const grille = new THREE.Mesh(new THREE.BoxGeometry(.05, .2, 1.1), trim); grille.position.set(2.37, .55, 0); g.add(grille);
  const bump = new THREE.Mesh(new THREE.BoxGeometry(.12, .16, Wd - .1), trim); bump.position.set(2.36, .38, 0); g.add(bump);
  const bump2 = bump.clone(); bump2.position.x = -2.36; g.add(bump2);
  if (taxi) {
    const sign = new THREE.Mesh(new THREE.BoxGeometry(.7, .26, .3), std({ color: '#fff7d0', emissive: '#ffe680', emissiveIntensity: night ? 2 : .4 })); sign.position.set(-.05, 1.77, 0); g.add(sign);
    const ck = document.createElement('canvas'); ck.width = 256; ck.height = 16; const x = ck.getContext('2d');
    for (let i = 0; i < 32; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#ffcc12'; x.fillRect(i * 8, j * 8, 8, 8); }
    const ct = new THREE.CanvasTexture(ck); ct.colorSpace = THREE.SRGBColorSpace;
    [-1, 1].forEach(sd => { const st = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .14), std({ map: ct })); st.position.set(0, .72, sd * (Wd / 2 + .005)); if (sd < 0) st.rotation.y = Math.PI; g.add(st); });
  }
  return shadowAll(g);
}

// ---------- car with a visible interior (for cabin close-ups) ----------
// Same body as car(), see-through glass, seats, dash with glowing cluster, steering wheel (+ optional spike).
// Driver sits on the left (z < 0). Returns group with userData.anchor points.
export function cabinCar({ color = '#a3122a', taxi = false, night = false, spike = true, glass = .3 } = {}) {
  const g = car({ color, taxi, night, open: true });
  g.traverse(m => { if (m.isMesh && m.material.transparent && m.material.opacity < .9) { m.material = m.material.clone(); m.material.opacity = glass; m.material.depthWrite = false; m.castShadow = false; if (glass <= 0) m.visible = false; } });
  const leather = std({ color: '#2a2422', roughness: .75 }); const plastic = std({ color: '#1d1f22', roughness: .6 });
  const seat = () => { const s = new THREE.Group();
    const c = new THREE.Mesh(new THREE.BoxGeometry(.55, .14, .5), leather); c.position.y = .52;
    const b = new THREE.Mesh(new THREE.BoxGeometry(.14, .7, .5), leather); b.position.set(-.28, .9, 0); b.rotation.z = -.18;
    const h = new THREE.Mesh(new THREE.BoxGeometry(.12, .2, .3), leather); h.position.set(-.36, 1.36, 0); s.add(c, b, h); return s; };
  const ds = seat(); ds.position.set(-.35, 0, -.42); const ps = seat(); ps.position.set(-.35, 0, .42); g.add(ds, ps);
  const dash = new THREE.Mesh(new THREE.BoxGeometry(.5, .32, 1.6), plastic); dash.position.set(.95, .92, 0); g.add(dash);
  const top = new THREE.Mesh(new THREE.BoxGeometry(.55, .05, 1.62), std({ color: '#2b2622', roughness: .8 })); top.position.set(.98, 1.08, 0); top.rotation.z = -.15; g.add(top);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(.42, .12), std({ color: '#0a1a20', emissive: '#22d3ee', emissiveIntensity: night ? 2.2 : 1.1 }));
  screen.position.set(.69, 1.02, -.42); screen.rotation.y = -Math.PI / 2; screen.rotation.x = 0; g.add(screen);
  const center = new THREE.Mesh(new THREE.PlaneGeometry(.26, .18), std({ color: '#0a1220', emissive: '#3b82f6', emissiveIntensity: night ? 1.8 : .9 }));
  center.position.set(.69, .95, 0); center.rotation.y = -Math.PI / 2; g.add(center);
  // steering wheel: rim + 3 spokes + hub, facing the driver (-x), tilted up
  const wheel = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.19, .028, 14, 40), std({ color: '#151515', roughness: .5 })); wheel.add(rim);
  [0, 2.2, -2.2].forEach(a => { const sp = new THREE.Mesh(new THREE.BoxGeometry(.03, .17, .02), plastic); sp.position.set(Math.sin(a) * .09, -Math.cos(a) * .09, 0); sp.rotation.z = a; wheel.add(sp); });
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .06, 24), std({ color: '#c9ced3', metalness: 1, roughness: .2 })); hub.rotation.x = Math.PI / 2; wheel.add(hub);
  if (spike) {
    const chrome = new THREE.MeshPhysicalMaterial({ color: '#e8ecf0', metalness: 1, roughness: .12, clearcoat: 1, envMapIntensity: 2.2 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .05, 28), chrome); base.rotation.x = Math.PI / 2; base.position.z = .05; wheel.add(base);
    for (let i = 0; i < 6; i++) { const bolt = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), std({ color: '#ffcf7a', metalness: 1, roughness: .3 })); bolt.position.set(Math.cos(i * 1.047) * .055, Math.sin(i * 1.047) * .055, .08); wheel.add(bolt); }
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.055, .5, 32), chrome); cone.rotation.x = Math.PI / 2; cone.position.z = .32; wheel.add(cone);
    g.userData.spike = cone;
  }
  wheel.rotation.y = -Math.PI / 2; wheel.rotation.x = 0; // face -x (driver)
  const tilt = new THREE.Group(); tilt.add(wheel); tilt.rotation.z = -.2; tilt.position.set(.55, .92, -.42); g.add(tilt);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .35), plastic); col.rotation.z = Math.PI / 2 - .2; col.position.set(.72, .89, -.42); g.add(col);
  g.userData.anchor = { wheel: new THREE.Vector3(.55, .92, -.42) };
  return shadowAll(g);
}

// seated driver card: torso bottom (kit y=330) on the seat, card origin = feet (kit y=600)
export const SEAT_H = 1.45;
export function seatLocal(side = -1, h = SEAT_H) { return new THREE.Vector3(-.15, .70 - 270 * h / 800, side * .42); }

// ---------- stickman cards ----------
// Requires global char() from characters/kit.js. Returns a card mesh whose texture can be swapped per frame.
const VB = [-240, -170, 480, 800];
export async function stickTexture(opts) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${VB[2] * 1.6}" height="${VB[3] * 1.6}" viewBox="${VB.join(' ')}">${window.char(opts)}</svg>`;
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function stickCard(tex, { height = 1.9, tint = '#ffffff', selfLit = .32 } = {}) {
  const w = height * VB[2] / VB[3];
  const geo = new THREE.PlaneGeometry(w, height);
  // feet (y=600 in kit units) sit on y=0
  const footFrac = (600 - VB[1]) / VB[3]; geo.translate(0, height * (footFrac - 0.5), 0);
  const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide, roughness: 1, color: tint, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: selfLit });
  const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = false;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 });
  m.userData.billboard = true; return m;
}
export function faceCamera(card, camera) {
  const p = camera.position; card.rotation.y = Math.atan2(p.x - card.position.x, p.z - card.position.z);
}

// ---------- clouds ----------
export function clouds(scene, n = 12) {
  const t = T.cloudTex();
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, fog: false, transparent: true, opacity: .95, depthWrite: false }));
    const a = T.rand() * Math.PI * 2, r = 500 + T.rand() * 400; s.position.set(Math.cos(a) * r, 160 + T.rand() * 140, Math.sin(a) * r);
    const k = 180 + T.rand() * 160; s.scale.set(k, k / 2, 1); scene.add(s);
  }
}

// ---------- camera path ----------
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export function camPath(keys) { // keys: [{t, pos:[x,y,z], look:[x,y,z], fov}]
  return (cam, time) => {
    let i = 0; while (i < keys.length - 2 && time > keys[i + 1].t) i++;
    const a = keys[i], b = keys[i + 1]; const u = ease(THREE.MathUtils.clamp((time - a.t) / (b.t - a.t), 0, 1));
    const P = new THREE.Vector3().fromArray(a.pos).lerp(new THREE.Vector3().fromArray(b.pos), u);
    const Lk = new THREE.Vector3().fromArray(a.look).lerp(new THREE.Vector3().fromArray(b.look), u);
    cam.position.copy(P); cam.lookAt(Lk); cam.fov = THREE.MathUtils.lerp(a.fov || 50, b.fov || 50, u); cam.updateProjectionMatrix(); return Lk;
  };
}






