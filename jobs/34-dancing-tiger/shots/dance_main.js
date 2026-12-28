// Festival stage, lights, camera and the 20-second dance.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeTiger, furU } from './tiger.js';
import { makeDance, BEAT, DUR } from './dance.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), std = o => new THREE.MeshStandardMaterial(o);
let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
const canv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

function backdrop() { return canv(2048, 1536, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b2a4a'); g.addColorStop(.45, '#0f6b73'); g.addColorStop(.75, '#1f8f7d'); g.addColorStop(1, '#0f4f58'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 150; i++) { const x = rnd() * w, y = h * (.1 + rnd() * .75), r = 12 + rnd() * 46, col = ['255,170,60', '255,90,120', '255,220,130', '70,220,220'][i % 4]; const q = c.createRadialGradient(x, y, r * .1, x, y, r); q.addColorStop(0, `rgba(${col},.22)`); q.addColorStop(.85, `rgba(${col},.30)`); q.addColorStop(1, `rgba(${col},0)`); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
}); }
function muggu() { return canv(2048, 2048, (c, w) => {
  const g = c.createRadialGradient(w / 2, w / 2, 100, w / 2, w / 2, w / 2); g.addColorStop(0, '#8c1f3a'); g.addColorStop(.6, '#6a1738'); g.addColorStop(1, '#3c0f30'); c.fillStyle = g; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); c.lineCap = 'round';
  const petal = (n, r0, r1, wd, fill, st, off = 0) => { for (let i = 0; i < n; i++) { c.save(); c.rotate((i + off) / n * Math.PI * 2); c.beginPath(); c.moveTo(0, -r0); c.bezierCurveTo(wd, -r0 - (r1 - r0) * .35, wd * .8, -r1 + (r1 - r0) * .2, 0, -r1); c.bezierCurveTo(-wd * .8, -r1 + (r1 - r0) * .2, -wd, -r0 - (r1 - r0) * .35, 0, -r0); if (fill) { c.fillStyle = fill; c.fill(); } c.strokeStyle = st; c.lineWidth = 9; c.stroke(); c.restore(); } };
  const ring = (r, l, s) => { c.beginPath(); c.arc(0, 0, r, 0, 7); c.lineWidth = l; c.strokeStyle = s; c.stroke(); }, dots = (n, r, s, f) => { c.fillStyle = f; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, s, 0, 7); c.fill(); } };
  petal(16, 560, 860, 95, '#e8751a', '#fff6e4'); petal(16, 560, 780, 60, '#ffc02e', '#fff6e4', .5); ring(560, 12, '#fff6e4'); ring(535, 6, '#fff6e4'); petal(12, 250, 520, 90, '#129a8a', '#fff6e4'); petal(12, 250, 440, 52, '#f04a78', '#fff6e4', .5); ring(245, 12, '#fff6e4'); petal(8, 40, 230, 62, '#ffc02e', '#fff6e4'); dots(48, 900, 11, '#fff6e4'); dots(16, 820, 14, '#fff6e4'); ring(945, 14, '#ffc02e'); ring(980, 6, '#fff6e4');
}); }

export async function build() {
  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); renderer.setPixelRatio(1); renderer.setSize(1080, 1920);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .80; document.getElementById('stage').appendChild(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1080 / 1920, .1, 60); scene.background = new THREE.Color('#0b2a4a');
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .16;
  const T = makeTiger(); scene.add(T.root); const D = makeDance(T);
  // lights
  scene.add(new THREE.HemisphereLight('#bfe4ff', '#8a4a38', 1.0));
  const key = new THREE.DirectionalLight('#ffeccd', 3.1); key.position.set(-2.4, 4.6, 4.2); key.castShadow = true; Object.assign(key.shadow.camera, { left: -2.2, right: 2.2, top: 2.6, bottom: -2.2, near: 1, far: 14 }); key.shadow.mapSize.set(2048, 2048); key.shadow.normalBias = .05; key.shadow.bias = -.0005; key.shadow.radius = 4; scene.add(key);
  const pA = new THREE.PointLight('#ff3d8b', 0, 8), pB = new THREE.PointLight('#20d8ff', 0, 8); pA.position.set(-1.9, 1.6, -1.3); pB.position.set(1.9, 1.6, -1.3); scene.add(pA, pB);
  // backdrop + floor + platform
  const bd = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 13, 48, 1, true, Math.PI * .5, Math.PI), new THREE.MeshBasicMaterial({ map: backdrop(), color: '#93a4b2', side: THREE.BackSide, toneMapped: true })); bd.position.set(0, 3.6, 2); scene.add(bd);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(12, 48), std({ color: '#0d4650', roughness: .55 })); fl.rotation.x = -Math.PI / 2; fl.position.y = -.42; fl.receiveShadow = true; scene.add(fl);
  const top = new THREE.Mesh(new THREE.CircleGeometry(1.62, 96), std({ map: muggu(), roughness: .5, color: '#b9aeb2' })); top.rotation.x = -Math.PI / 2; top.position.y = .004; top.receiveShadow = true; scene.add(top);
  const side = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.78, .42, 96), std({ color: '#c81e4a', roughness: .5 })); side.position.y = -.21; side.receiveShadow = true; scene.add(side);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(1.67, .045, 14, 120), std({ color: '#ffc23a', metalness: .85, roughness: .28 })); lip.rotation.x = Math.PI / 2; scene.add(lip);
  // marigold strings (instanced ruffled flowers)
  const pet = []; for (let i = 0; i < 34; i++) { const y = 1 - 2 * (i + .5) / 34, r = Math.sqrt(1 - y * y), a = i * 2.39996, n = V(Math.cos(a) * r, y, Math.sin(a) * r), g = new THREE.CircleGeometry(.030, 7); const gp = g.attributes.position; for (let j = 0; j < gp.count; j++) gp.setZ(j, .012 * Math.pow(Math.hypot(gp.getX(j), gp.getY(j)) / .03, 2)); g.computeVertexNormals(); g.lookAt(n.clone().add(V(0, .35, 0)).normalize()); g.translate(n.x * .043, n.y * .036, n.z * .043); pet.push(g); }
  const fg = mergeGeometries(pet);
  const strands = []; for (let i = 0; i < 17; i++) { const x = (i - 8) * .30; strands.push({ x, z: -2.0 - .25 * Math.cos(x), n: Math.abs(i - 8) < 1 ? 9 : 14 + Math.round(Math.abs(i - 8) * 2.2 + (i % 2) * 4), ph: rnd() * 6 }); }
  const swag = []; for (let s = 0; s < 4; s++) for (let i = 0; i <= 13; i++) { const u = i / 13; swag.push([(s - 2 + u) * 1.05, 3.02 - .34 * 4 * u * (1 - u), -1.86]); }
  const cnt = strands.reduce((a, s) => a + s.n, 0) + swag.length + 44, fm = new THREE.InstancedMesh(fg, std({ roughness: .8, side: THREE.DoubleSide }), cnt); fm.castShadow = false; const cols = ['#ff8a00', '#ffc400', '#ff5a00', '#fff4e0'].map(c => new THREE.Color(c)); let q = 0; const M = new THREE.Matrix4();
  const fixed = []; for (const p of swag) { fm.setColorAt(q, cols[Math.floor(q / 2) % 2 ? 1 : 0]); M.makeTranslation(...p); fm.setMatrixAt(q++, M); }
  for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2; fm.setColorAt(q, cols[i % 4 === 3 ? 3 : i % 2]); M.makeTranslation(Math.sin(a) * 1.78, -.13, Math.cos(a) * 1.78); fm.setMatrixAt(q++, M); }
  const q0 = q; strands.forEach((s, i) => { for (let j = 0; j < s.n; j++) fm.setColorAt(q++, j === s.n - 1 ? cols[2] : j % 5 === 4 ? cols[3] : cols[i % 2]); }); scene.add(fm);
  // mango leaves on the swag
  const lg = new THREE.ConeGeometry(.055, .30, 4); lg.scale(1, 1, .16); lg.rotateX(Math.PI); const lm = new THREE.InstancedMesh(lg, std({ color: '#2f9e3a', roughness: .5 }), 26); for (let i = 0; i < 26; i++) { M.makeRotationZ((rnd() - .5) * .3); M.setPosition(-2 + i * .16, 3.0, -1.95); lm.setMatrixAt(i, M); } scene.add(lm);
  // string bulbs
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.034, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff' }), 60); const bp = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 20; i++) { const u = i / 19; bp.push(V(-2.4 + u * 4.8, 2.72 + r * .30 - .5 * Math.sin(Math.PI * ((u * (2 + r)) % 1)) * .7, -2.7 - r * .25)); } bp.forEach((p, i) => { M.makeTranslation(p.x, p.y, p.z); bulbs.setMatrixAt(i, M); bulbs.setColorAt(i, new THREE.Color('#fff')); }); scene.add(bulbs);
  // rim lamps (diyas) in front
  const flames = []; for (let i = 0; i < 9; i++) { const a = (i - 4) * .27, g = new THREE.Group(); const cup = new THREE.Mesh(new THREE.SphereGeometry(.075, 20, 10, 0, 6.3, Math.PI / 2, Math.PI / 2), std({ color: '#c45a26', roughness: .7, side: THREE.DoubleSide })); cup.scale.y = .7; cup.position.y = .055; const f = new THREE.Mesh(new THREE.SphereGeometry(.024, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.7, .5) })); f.position.y = .10; g.add(cup, f); g.position.set(Math.sin(a) * 1.5, .004, Math.cos(a) * 1.5); cup.castShadow = true; flames.push(f); scene.add(g); }
  // dhol drums
  const wood = std({ color: '#a8481c', roughness: .45 }), skin = std({ color: '#f3e2c0', roughness: .8 }), rope = std({ color: '#fff0cf', roughness: .8 }), drums = [];
  for (const k of [-1, 1]) { const g = new THREE.Group(), pr = [[.24, -.32], [.30, -.16], [.32, 0], [.30, .16], [.24, .32]].map(p => new THREE.Vector2(...p)); const b = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(20), 36), wood); b.castShadow = true; g.add(b); for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.245, .245, .02, 36), skin); h.position.y = s * .325; const rg = new THREE.Mesh(new THREE.TorusGeometry(.245, .022, 10, 40), std({ color: '#d4112f', roughness: .5 })); rg.rotation.x = Math.PI / 2; rg.position.y = s * .32; g.add(h, rg); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, a2 = a + (i % 2 ? .2 : -.2); const c = new THREE.CatmullRomCurve3([V(Math.cos(a) * .25, .31, Math.sin(a) * .25), V(Math.cos((a + a2) / 2) * .328, 0, Math.sin((a + a2) / 2) * .328), V(Math.cos(a2) * .25, -.31, Math.sin(a2) * .25)]); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 12, .007, 5), rope)); } g.position.set(k * 1.08, .335, -.80); g.rotation.set(Math.PI / 2, 0, k * .75, 'YXZ'); g.rotation.set(Math.PI / 2 , 0, -k * .75); scene.add(g); drums.push(g); }
  // petals (always) + confetti (burst on beat 36)
  const pg = new THREE.CircleGeometry(.030, 7); pg.scale(1, .65, 1); const NP = 46, NC = 170, pm = new THREE.InstancedMesh(pg, std({ roughness: .7, side: THREE.DoubleSide }), NP), cm = new THREE.InstancedMesh(new THREE.PlaneGeometry(.035, .05), std({ roughness: .5, side: THREE.DoubleSide }), NC); pm.frustumCulled = cm.frustumCulled = fm.frustumCulled = false;
  const pd = Array.from({ length: NP }, (_, i) => { pm.setColorAt(i, new THREE.Color(['#ff8a00', '#ffc400', '#ff3d6e'][i % 3])); return { x: (rnd() - .5) * 3.2, z: -1.5 + rnd() * 2.6, y: rnd(), n: 2 + Math.floor(rnd() * 2), a: rnd() * 6, r: 1 + Math.floor(rnd() * 3) }; });
  const cd = Array.from({ length: NC }, (_, i) => { cm.setColorAt(i, new THREE.Color(['#ffc400', '#ff3d8b', '#20d8c8', '#ffffff', '#ff7a1a'][i % 5])); const s = i % 2 ? 1 : -1; return { p: V(s * 1.25, .1, -.5 + rnd() * .5), v: V(-s * (.2 + rnd() * 1.7), 4.6 + rnd() * 2.6, (rnd() - .4) * 1.5), a: rnd() * 6, w: 5 + rnd() * 9 }; });
  scene.add(pm, cm);
  // post
  const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1080, 1920, { samples: 4, type: THREE.HalfFloatType })); comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(540, 960), .16, .45, 1.5)); comp.addPass(new OutputPass());

  // camera cuts, in beats: [start, from{pos,look,fov}, to]
  const C = [
    [0, [.0, 1.15, 5.45], [0, 1.02, 0], [.25, 1.25, 5.0], [0, 1.05, 0]],
    [4, [-2.3, .6, 4.9], [0, 1.04, 0], [-1.3, .7, 5.1], [0, 1.05, 0]],
    [8, [.7, 1.0, 5.2], [0, 1.0, 0], [.15, 1.10, 4.35], [0, 1.08, 0]],
    [12, [2.0, 1.5, 4.8], [0, 1.0, 0], [1.0, 1.35, 5.2], [0, 1.0, 0]],
    [16, [0, .75, 5.3], [0, 1.14, 0], [0, .85, 5.0], [0, 1.12, 0]],
    [20, [-.35, 1.42, 3.25], [0, 1.32, 0], [.18, 1.45, 2.85], [0, 1.34, 0]],
    [24, [0, 1.5, 5.9], [0, 1.02, 0], [0, 1.2, 5.3], [0, 1.04, 0]],
    [28, [1.5, .5, 4.9], [0, 1.06, 0], [.4, .7, 5.2], [0, 1.06, 0]],
    [32, [-.9, 1.25, 4.2], [0, 1.0, 0], [.0, 1.25, 4.5], [0, 1.06, 0]],
    [35, [0, .55, 5.9], [0, 1.28, 0], [0, .65, 5.6], [0, 1.22, 0]],
    [38, [-.2, 1.15, 5.7], [0, 1.02, 0], [0, 1.15, 5.45], [0, 1.02, 0]], [40]];
  const L = (a, b, u) => V(...a).lerp(V(...b), u), hsl = new THREE.Color(), e = new THREE.Euler(), qt = new THREE.Quaternion(), S1 = V(1, 1, 1);
  return { duration: DUR, stage: { renderer, render: () => comp.render() }, update(t) {
    const b = t / BEAT, fr = b % 1, pulse = Math.exp(-fr * 4.5), o = D.pose(t, furU);
    let i = C.length - 2; while (C[i][0] > b) i--; const c = C[i], u = (b - c[0]) / (C[i + 1][0] - c[0]), s = u * u * (3 - 2 * u) * .4 + u * .6;
    cam.position.copy(L(c[1], c[3], s)); const lk = L(c[2], c[4], s); const tx = b >= 20 && b < 24 ? T.bones.head.localToWorld(V(0, .3, 0)).x * .85 : T.bones.hips.getWorldPosition(V()).x * .8; lk.x += tx; cam.position.x += tx * .5; cam.lookAt(lk); cam.fov = 30 - .55 * pulse; cam.updateProjectionMatrix();
    // coloured lights change each beat
    const h = (Math.floor(b) * .27) % 1; pA.color.setHSL((h + .9) % 1, 1, .55); pB.color.setHSL((h + .45) % 1, 1, .55); pA.intensity = pB.intensity = 2 + 5 * pulse; furU.uRimA.value.copy(pB.color).multiplyScalar(.7 + .6 * pulse); furU.uRimB.value.copy(pA.color).multiplyScalar(.7 + .6 * pulse);
    bp.forEach((p, j) => bulbs.setColorAt(j, hsl.set(['#ffb640', '#ff5a7a', '#5ff0e0'][j % 3]).multiplyScalar((j + Math.floor(b)) % 2 ? .6 : .9 + 1.6 * pulse))); bulbs.instanceColor.needsUpdate = true;
    let k = q0; strands.forEach(st => { const a = .045 * Math.sin(t * Math.PI * .8 + st.ph); for (let j = 0; j < st.n; j++) { const d = j * .098; M.makeTranslation(st.x + Math.sin(a) * d, 3.08 - d, st.z); fm.setMatrixAt(k++, M); } }); fm.instanceMatrix.needsUpdate = true;
    drums.forEach((g, j) => { const p = Math.floor(b) % 2 === j ? pulse : 0; g.scale.set(1 + .05 * p, 1 - .06 * p, 1 + .05 * p); }); flames.forEach((f, j) => f.scale.set(1, 1.7 + .35 * Math.sin(t * Math.PI * 7.2 + j * 2), 1));
    pd.forEach((p, j) => { const y = 3.2 - ((p.y + p.n * t / DUR * 1) % 1) * 3.2; M.compose(V(p.x + .14 * Math.sin(p.a + t * Math.PI * .6), y, p.z), qt.setFromEuler(e.set(p.a + t * Math.PI * .4 * p.r, p.a * 2, t * Math.PI * .6)), S1); pm.setMatrixAt(j, M); }); pm.instanceMatrix.needsUpdate = true;
    const ct = t - 35.6 * BEAT; cm.visible = ct > 0; if (cm.visible) { cd.forEach((p, j) => { const g = 1 - Math.exp(-2.2 * ct), x = p.p.x + p.v.x * g / 2.2 * 1.6, y = p.p.y + (p.v.y + 1.6) * g / 2.2 * 1.35 - 1.25 * ct; M.compose(V(x + .05 * Math.sin(ct * 5 + p.a), y, p.p.z + p.v.z * g / 2.2), qt.setFromEuler(e.set(p.a + ct * p.w, ct * p.w * .7, p.a)), S1); cm.setMatrixAt(j, M); }); cm.instanceMatrix.needsUpdate = true; }
    return o;
  } };
}
