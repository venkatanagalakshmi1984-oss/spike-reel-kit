// Round 3D people made in code: no models, no downloads. Used by the "kaani / andhuke" style (docs/KAANI-ANDHUKE-STYLE.md).
//   const nanna = person(LOOK.nanna); scene.add(nanna.g);
//   nanna.g.position.set(x, groundY, z); nanna.g.rotation.y = ...;      // a person faces +z
//   nanna.pose(POSE.cheer(t), { face: 'happy', gaze: [0, 0], talk: 0, blink: 0 });
// Hand targets are in chest space: x = the person's own left (+), y up from the shoulder line, z forward. World targets: { w: Vector3 }.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const std = o => new THREE.MeshStandardMaterial({ roughness: .58, metalness: 0, ...o });
const lerp = (a, b, k) => a + (b - a) * k;
const C = c => new THREE.Color(c);

// ---------- a tube whose rings move every frame (limbs, body, skirts) ----------
class Loft {
  constructor(rings, seg, mat) {
    this.n = rings; this.s = seg; const g = this.geo = new THREE.BufferGeometry(); const N = rings * seg;
    this.p = new Float32Array(N * 3); this.c = new Float32Array(N * 3); const uv = new Float32Array(N * 2), idx = [];
    for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { uv[(i * seg + j) * 2] = j / seg; uv[(i * seg + j) * 2 + 1] = i / (rings - 1); if (i < rings - 1) { const a = i * seg + j, b = i * seg + (j + 1) % seg; idx.push(a, b, a + seg, b, b + seg, a + seg); } }
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
  }
  set(R) { // R: [{ c, x, y, rx, ry, col }], x and y are the ring's own axes
    let k = 0;
    for (const r of R) for (let j = 0; j < this.s; j++, k += 3) {
      const a = -j / this.s * Math.PI * 2, u = Math.cos(a) * r.rx, v = Math.sin(a) * r.ry;
      this.p[k] = r.c.x + r.x.x * u + r.y.x * v; this.p[k + 1] = r.c.y + r.x.y * u + r.y.y * v; this.p[k + 2] = r.c.z + r.x.z * u + r.y.z * v;
      this.c[k] = r.col.r; this.c[k + 1] = r.col.g; this.c[k + 2] = r.col.b;
    }
    this.geo.attributes.position.needsUpdate = this.geo.attributes.color.needsUpdate = true; this.geo.computeVertexNormals();
  }
}
// two-bone reach: where the elbow / knee goes
function reach(a, target, l1, l2, pole) {
  const d = target.clone().sub(a); let L = d.length(); const max = (l1 + l2) * .999; if (L > max) { d.multiplyScalar(max / L); L = max; } if (L < .08) { d.setLength(.08); L = .08; }
  const u = d.clone().normalize(), p = pole.clone().addScaledVector(u, -pole.dot(u)).normalize();
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return { j: a.clone().addScaledVector(u, x).addScaledVector(p, h), e: a.clone().add(d), side: u.clone().cross(p).normalize() };
}
const LIMB = 15;
function limbRings(a, j, e, side, prof) { // prof: [[s, radius, colour]...] along the limb; a repeated s makes a sharp cuff
  const q1 = a.clone().lerp(j, .58), q2 = j.clone().lerp(e, .42);
  const at = s => s < .32 ? a.clone().lerp(q1, s / .32) : s > .68 ? q2.clone().lerp(e, (s - .68) / .32) : (() => { const k = (s - .32) / .36; return q1.clone().multiplyScalar((1 - k) * (1 - k)).addScaledVector(j, 2 * k * (1 - k)).addScaledVector(q2, k * k); })();
  return prof.map(([s, r, col]) => { const t = at(Math.min(1, s + .01)).sub(at(Math.max(0, s - .01))).normalize(); const x = side.clone().addScaledVector(t, -side.dot(t)).normalize(); return { c: at(s), x, y: t.clone().cross(x).negate(), rx: r, ry: r, col }; });
}

// ---------- head ----------
const HX = .158, HY = .186, HZ = .165;
const jaw = Y => Y < 0 ? 1 - .16 * Y * Y : 1 - .03 * Y * Y;
const faceZ = (x, y) => { const Y = y / HY, X = x / (HX * jaw(Y)); return HZ * Math.sqrt(Math.max(.02, 1 - X * X - Y * Y)); };
const onFace = (x, y, o = 0) => V(x, y, faceZ(x, y) + o);
const ball = (rx, ry, rz, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 16), m); o.scale.set(rx, ry, rz); o.position.set(x, y, z); return o; };
const cyl = (a, b, h, m, x = 0, y = 0, z = 0, s = 28) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, s), m); o.position.set(x, y, z); return o; };
const lipLine = (pts, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => onFace(x, y, .002))), 20, r, 8), m);
function facePatch(pts, off, m) { // filled shape wrapped on the face
  const c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]), pos = [], idx = [], K = 4, n = pts.length;
  for (let k = 0; k <= K; k++) for (const p of pts) { const x = lerp(c[0], p[0], k / K), y = lerp(c[1], p[1], k / K), v = onFace(x, y, off * (k === K ? .2 : 1)); pos.push(v.x, v.y, v.z); }
  for (let k = 0; k < K; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + (i + 1) % n; idx.push(a, a + n, b, b, a + n, b + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); m.side = THREE.DoubleSide; return new THREE.Mesh(g, m);
}
const oval = (cx, cy, rx, ry, n = 22) => Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * 6.2832) * rx, cy + Math.sin(i / n * 6.2832) * ry]);
const grin = (w, top, dip, sag) => { const o = []; for (let i = 0; i <= 12; i++) { const k = i / 12 * 2 - 1; o.push([k * w, top + sag * k * k]); } for (let i = 11; i > 0; i--) { const k = i / 12 * 2 - 1; o.push([k * w, top - dip + (dip + sag) * k * k]); } return o; };

// eye: size, lid (0 open .. 1 shut), pupil size; brow: raise, tilt (+ = worried, - = angry); mouth name
export const FACE = {
  happy: { eye: 1, lid: .12, pup: 1, raise: .012, tilt: .1, mouth: 'grin' }, smile: { eye: 1, lid: .16, pup: 1, raise: .004, tilt: .05, mouth: 'smile' },
  calm: { eye: 1, lid: .22, pup: 1, raise: 0, tilt: 0, mouth: 'flat' }, smug: { eye: 1, lid: .45, pup: 1, raise: .004, tilt: -.12, mouth: 'side' },
  worry: { eye: 1.15, lid: .05, pup: .9, raise: .018, tilt: .42, mouth: 'frown' }, sad: { eye: 1, lid: .32, pup: 1, raise: .008, tilt: .5, mouth: 'frown' },
  angry: { eye: 1.05, lid: .28, pup: .9, raise: -.01, tilt: -.45, mouth: 'teeth' }, strain: { eye: 1, lid: .62, pup: .9, raise: -.008, tilt: -.38, mouth: 'teeth' },
  shock: { eye: 1.75, lid: 0, pup: .62, raise: .055, tilt: .2, mouth: 'o' }, shout: { eye: 1.35, lid: 0, pup: .8, raise: .03, tilt: -.1, mouth: 'shout' }
};
function makeHead(o) {
  const g = new THREE.Group(), skin = std({ color: o.skin }), dark = std({ color: o.hairColor, roughness: .5 }), lip = std({ color: C(o.skin).multiplyScalar(.42), roughness: .6 });
  const hg = new THREE.SphereGeometry(1, 40, 30), p = hg.attributes.position; for (let i = 0; i < p.count; i++) { const Y = p.getY(i), k = jaw(Y); p.setXYZ(i, p.getX(i) * HX * k, Y * HY, p.getZ(i) * HZ * (p.getZ(i) > 0 ? 1 : 1.04) * k); } hg.computeVertexNormals();
  g.add(new THREE.Mesh(hg, skin), ball(.024, .03, .03, skin, 0, -.018, HZ + .006), ball(.022, .04, .03, skin, HX - .002, -.005, -.01), ball(.022, .04, .03, skin, -HX + .002, -.005, -.01));
  // hair: a shell with a wavy hairline, or only the sides for bald heads
  if (o.hair !== 'none') {
    const A = 48, R = 12, pos = [], idx = [], bald = o.hair === 'bald';
    for (let i = 0; i <= R; i++) for (let j = 0; j < A; j++) {
      const a = j / A * Math.PI * 2, f = (Math.cos(a) + 1) / 2; // f = 1 at the forehead, 0 at the back
      const low = lerp(2.12, .86, Math.pow(f, .8)) - (Math.abs(Math.sin(a)) > .8 ? .02 : 0) + .035 * Math.sin(a * 7) * f, top = bald ? lerp(1.25, 1.1, f) : 0;
      const th = lerp(top, bald && f > .72 ? top : low, Math.min(1, i / (R - 1))), r = i === R ? 1.0 : bald ? 1.05 + .02 * Math.sin(a * 9) : 1.085 + .03 * f * Math.sin(th) + .012 * Math.sin(a * 11);
      pos.push(Math.sin(a) * Math.sin(th) * HX * r, Math.cos(th) * HY * (i === R ? .99 : r), Math.cos(a) * Math.sin(th) * HZ * r * 1.02);
    }
    for (let i = 0; i < R; i++) for (let j = 0; j < A; j++) { const a = i * A + j, b = i * A + (j + 1) % A; idx.push(a, a + A, b, b, a + A, b + A); }
    const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); h.setIndex(idx); h.computeVertexNormals(); g.add(new THREE.Mesh(h, Object.assign(dark.clone(), { side: THREE.DoubleSide })));
  }
  if (o.hair === 'bun') { g.add(ball(.075, .075, .065, dark, 0, .03, -HZ - .05)); const w = std({ color: '#fffbe8' }); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; g.add(ball(.017, .017, .017, w, Math.cos(a) * .078, .03 + Math.sin(a) * .078, -HZ - .02)); } }
  if (o.bindi) g.add(ball(.0095, .0095, .004, std({ color: '#c8102e' }), 0, .068, faceZ(0, .068)));
  if (o.hair === 'bun') for (const s of [1, -1]) g.add(ball(.011, .015, .011, std({ color: '#ffc933', metalness: .5, roughness: .3 }), s * (HX + .008), -.052, 0));
  if (o.moustache) { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.062, -.074], [-.034, -.053], [0, -.05], [.034, -.053], [.062, -.074]].map(([x, y]) => onFace(x, y, .004))), 20, .0125, 8), dark); g.add(m); }
  if (o.glasses) for (const s of [1, -1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.043, .0055, 8, 26), std({ color: '#20242a', roughness: .3 })); t.position.copy(onFace(s * .056, .022, .03)); g.add(t); }
  // eyes
  const white = std({ color: '#ffffff', roughness: .25, emissive: '#ffffff', emissiveIntensity: .16 }), ink = std({ color: '#140d0a', roughness: .2 }), eyes = [];
  for (const s of [1, -1]) {
    const e = new THREE.Group(); e.position.copy(onFace(s * .056, .022, -.012)); const w = ball(.036, .041, .03, white), pu = ball(.0175, .019, .01, ink), sh = ball(.0055, .0055, .004, white);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), skin); lid.scale.set(.0385, .0435, .0325); e.add(w, pu, sh, lid); g.add(e);
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(.0095, .052, 4, 10), dark); b.rotation.z = Math.PI / 2; const bg = new THREE.Group(); bg.add(b); g.add(bg); eyes.push({ s, e, pu, sh, lid, bg });
  }
  // mouths
  const red = () => std({ color: '#6d1018', roughness: .7 }), tooth = () => std({ color: '#ffffff', roughness: .3, emissive: '#ffffff', emissiveIntensity: .12 });
  const M = {
    grin: [facePatch(grin(.056, -.072, .046, .014), .004, red()), facePatch(grin(.047, -.075, .014, .012), .0065, tooth())],
    smile: [lipLine([[-.05, -.078], [-.026, -.093], [0, -.098], [.026, -.093], [.05, -.078]], .0052, lip)], flat: [lipLine([[-.036, -.09], [0, -.092], [.036, -.09]], .0052, lip)],
    side: [lipLine([[-.03, -.094], [0, -.095], [.03, -.088], [.05, -.074]], .0052, lip)], frown: [lipLine([[-.044, -.108], [-.02, -.093], [0, -.09], [.02, -.093], [.044, -.108]], .0052, lip)],
    o: [facePatch(oval(0, -.1, .028, .037), .004, red())], talk: [facePatch(oval(0, -.092, .03, .019), .004, red())], shout: [facePatch(oval(0, -.1, .045, .044), .004, red()), facePatch(grin(.03, -.066, .012, -.006), .0065, tooth())],
    teeth: [facePatch(grin(.05, -.078, .03, -.004), .003, lip.clone()), facePatch(grin(.044, -.082, .021, -.003), .006, tooth())]
  };
  const mouths = {}; for (const k in M) { const q = new THREE.Group(); q.add(...M[k]); q.visible = false; g.add(q); mouths[k] = q; }
  // hats
  if (o.hat === 'helmet') { const y = std({ color: o.hatColor || '#ffc21a', roughness: .35 }), d = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2), y); d.scale.set(.192, .175, .2); d.position.y = .062; const br = cyl(.2, .212, .018, y, 0, .066, .012); br.scale.z = 1.12; const rg = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), y); rg.scale.set(.026, .186, .212); rg.position.y = .058; g.add(d, br, rg); }
  if (o.hat === 'captain') { const w = std({ color: '#f7f7f2' }), k = std({ color: '#16213a', roughness: .35 }); const top = cyl(.225, .175, .07, w, 0, .185, .005); top.rotation.x = .06; const v = ball(.13, .012, .1, k, 0, .108, .13); v.rotation.x = .28; g.add(top, cyl(.172, .17, .052, k, 0, .126, 0), v, ball(.022, .026, .01, std({ color: '#ffc933', metalness: .6, roughness: .3 }), 0, .132, .172)); }
  if (o.hat === 'cap') { const c = std({ color: o.hatColor || '#1d6fd1' }), d = new THREE.Mesh(new THREE.SphereGeometry(1, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2), c); d.scale.set(.178, .16, .186); d.position.y = .055; g.add(d, ball(.105, .012, .1, c, 0, .07, .2)); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); for (const k in mouths) mouths[k].traverse(m => { m.castShadow = false; });
  g.face = (name = 'smile', { gaze = [0, 0], blink = 0, talk = 0 } = {}) => {
    const f = FACE[name] || FACE.smile;
    for (const { s, e, pu, sh, lid, bg } of eyes) {
      e.scale.setScalar(f.eye); const gx = gaze[0] * .016, gy = gaze[1] * .018; pu.scale.set(.0175 * f.pup, .019 * f.pup, .01); pu.position.set(gx, gy, .0265 - 9 * (gx * gx + gy * gy)); sh.position.set(gx + .006, gy + .007, pu.position.z + .008);
      const l = Math.max(f.lid, blink); lid.rotation.x = lerp(-1.4, 1.35, l); lid.visible = l > .02 || f.eye < 1.3;
      const by = .078 + f.raise + (f.eye - 1) * .034; bg.position.copy(onFace(s * .057, by, .009)); bg.rotation.set(-.12, s * .32, s * -f.tilt);
    }
    const mo = talk ? 'talk' : f.mouth; for (const k in mouths) mouths[k].visible = k === mo;
  };
  return g;
}

// ---------- hands and feet ----------
function makeHand(skin, s) { // fingers point along -y, palm faces +z
  const g = new THREE.Group(), open = new THREE.Group(), grip = new THREE.Group(); g.add(ball(.034, .042, .018, skin, 0, -.035, 0), open, grip);
  const cap = (r, l, x, y, z, rz = 0, rx = 0) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 4, 8), skin); c.position.set(x, y, z); c.rotation.set(rx, 0, rz); return c; };
  for (let i = 0; i < 4; i++) { const x = (i - 1.5) * .0165; open.add(cap(.0088, .038 - Math.abs(i - 1.4) * .005, x, -.088 + Math.abs(i - 1.4) * .004, .002, (i - 1.5) * .07)); grip.add(cap(.0095, .02, x, -.07, .018, 0, -.9), cap(.0095, .012, x, -.055, .036, 0, 1.5)); }
  open.add(cap(.0095, .026, s * .04, -.042, .006, s * .7)); grip.add(cap(.0095, .024, s * .024, -.04, .034, s * 1.1));
  g.grip = k => { open.visible = !k; grip.visible = !!k; }; g.grip(0); return g;
}
function makeFoot(o, skin) { const g = new THREE.Group(); if (o.shoes) { const m = std({ color: o.shoes, roughness: .4 }); g.add(ball(.05, .042, .118, m, 0, .036, .05), ball(.052, .016, .125, std({ color: '#1a1a1a' }), 0, .014, .05)); return g; }
  const so = std({ color: '#2a2f3c', roughness: .8 }); const sole = ball(.05, .012, .124, so, 0, .01, .05), st = new THREE.Mesh(new THREE.TorusGeometry(.046, .009, 8, 20, Math.PI), std({ color: o.strap || '#8a3b1e' })); st.position.set(0, .02, .075); st.scale.y = .95; g.add(sole, ball(.043, .034, .108, skin, 0, .038, .045), st); for (let i = 0; i < 5; i++) g.add(ball(.0115, .011, .015, skin, (i - 2) * .0175, .026, .148 - Math.abs(i - 1.4) * .007)); return g; }

const checks = (a, b) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = a; x.fillRect(0, 0, 128, 128); x.fillStyle = b; x.globalAlpha = .75; x.fillRect(0, 50, 128, 12); x.fillRect(50, 0, 12, 128); x.globalAlpha = .35; x.fillRect(0, 84, 128, 30); x.fillRect(84, 0, 30, 128); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 5); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// ---------- the person ----------
const UP = .27, FO = .255, TH = .41, SH = .40, HIP = .86, CHEST = .475; // bone lengths (metres, for a 1.72 m person)
export function person(opts = {}) {
  const o = { skin: '#9a6340', hair: 'short', hairColor: '#17110f', top: '#d8231f', sleeve: 1, bottom: 'pants', bottomColor: '#1d3a7a', size: 1, wide: 1, ...opts };
  const g = new THREE.Group(), body = new THREE.Group(); body.scale.setScalar(o.size); g.add(body);
  const skin = std({ color: o.skin }), cloth = () => std({ vertexColors: true, roughness: .74 });
  const SK = C(o.skin), TP = C(o.top), BT = C(o.bottomColor), W = o.wide, skirt = ['saree', 'dhoti', 'lungi'].includes(o.bottom), bare = skirt || o.bottom === 'shorts';
  const torso = new Loft(o.bottom === 'saree' ? 14 : 13, 24, cloth()), arms = [1, -1].map(() => new Loft(LIMB, 14, cloth())), legs = [1, -1].map(() => new Loft(LIMB, 16, cloth())); body.add(torso.mesh, ...arms.map(a => a.mesh), ...legs.map(a => a.mesh));
  const head = makeHead(o), neck = new Loft(3, 14, cloth()), hands = [1, -1].map(s => makeHand(skin, s)), feet = [1, -1].map(() => makeFoot(o, skin)), chest = new THREE.Group(); body.add(head, neck.mesh, ...hands, ...feet, chest);
  const sk = skirt ? new Loft(11, 30, o.bottom === 'lungi' ? std({ map: checks(o.bottomColor, o.check || '#ffffff'), roughness: .8 }) : cloth()) : null; if (sk) body.add(sk.mesh);
  // things worn on the chest
  const shape = y => { const k = (y + CHEST) / CHEST; return [lerp(.15, .183, Math.min(1, k * 1.15)) * W, lerp(.118, .125, k) * (.6 + .4 * W)]; };
  if (o.pallu) { // the free end of the saree: right hip, across the chest, over the left shoulder, down the back
    const path = [[-1.9, -.40], [-1.1, -.33], [-.45, -.24], [.05, -.14], [.42, -.03], [.72, .055], [1.35, .075], [2.1, .03], [2.55, -.1], [2.7, -.26], [2.75, -.42]], pos = [], col = [], idx = [], N = 44, K = 7, c1 = C(o.pallu), c2 = C(o.border || '#ffc933');
    const cv = new THREE.CatmullRomCurve3(path.map(([a, y]) => V(a, y, 0)));
    for (let i = 0; i <= N; i++) { const q = cv.getPoint(i / N), tn = cv.getTangent(i / N); for (let j = 0; j < K; j++) { const w = (j / (K - 1) - .5) * .17, a = q.x - tn.y * w * 2.2, y = q.y + tn.x * w * .9, [rx, rz] = shape(Math.min(0, y)); const sh = y > -.03 ? 1 - Math.pow(Math.max(0, (y + .03) / .17), 2) * .55 : 1, off = .022 + .004 * Math.sin(j * 2.1 + i * .3); pos.push(Math.sin(a) * (rx * sh + off), y, Math.cos(a) * (rz * sh + off)); const e = j === 0 || j === K - 1 || i >= N - 2 ? c2 : c1; col.push(e.r, e.g, e.b); if (i < N && j < K - 1) { const a0 = i * K + j; idx.push(a0, a0 + 1, a0 + K, a0 + 1, a0 + K + 1, a0 + K); } } }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); q.setIndex(idx); q.computeVertexNormals(); const m = new THREE.Mesh(q, Object.assign(cloth(), { side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; chest.add(m);
  }
  const front = (x, y, off = .006) => { const [rx, rz] = shape(y); return V(x, y, rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2)) + off); };
  if (o.buttons) for (let i = 0; i < 4; i++) { const b = ball(.008, .008, .004, std({ color: o.buttons })); b.position.copy(front(0, -.07 - i * .085)); chest.add(b); }
  if (o.vest) { // orange safety vest with reflective strips
    const ring = (y0, y1, c, e = .012) => { const pos = [], idx = [], N = 36; for (let i = 0; i <= N; i++) { const a = .16 + i / N * (Math.PI * 2 - .32); for (const y of [y0, y1]) { const [rx, rz] = shape(y), t = y > -.05 ? .97 : 1; pos.push(Math.sin(a) * (rx * t + e), y, Math.cos(a) * (rz * t + e)); } if (i < N) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); const m = new THREE.Mesh(q, std({ color: c, side: THREE.DoubleSide, roughness: .6, emissive: c, emissiveIntensity: .06 })); m.castShadow = m.receiveShadow = true; return m; };
    chest.add(ring(-.44, -.11, o.vest), ring(-.35, -.305, '#f4f6e8', .016), ring(-.23, -.185, '#f4f6e8', .016));
    for (const s of [1, -1]) { const p = new THREE.CatmullRomCurve3([V(s * .1, -.12, .128), V(s * .112, -.03, .112), V(s * .115, .045, .05), V(s * .115, .045, -.05), V(s * .112, -.03, -.112), V(s * .1, -.12, -.128)]); const m = new THREE.Mesh(new THREE.TubeGeometry(p, 24, .02, 8), std({ color: o.vest, roughness: .6 })); m.scale.set(1, 1, 1.02); m.castShadow = true; chest.add(m); }
  }
  if (o.towel) { const m = std({ color: o.towel, roughness: .9 }); const p = new THREE.CatmullRomCurve3([V(.1, -.3, .15), V(.115, -.12, .15), V(.11, .03, .09), V(.1, .06, -.02), V(.11, 0, -.12), V(.1, -.2, -.145)]); const t = new THREE.Mesh(new THREE.TubeGeometry(p, 30, .03, 8), m); t.castShadow = true; chest.add(t); }

  if (o.legs === false) for (const q of [...legs.map(a => a.mesh), ...feet, ...(sk ? [sk.mesh] : [])]) q.visible = false; // standing behind something: no feet poking through it
  const api = { g, head, hands, feet, o, chest };
  const E = new THREE.Euler(), Q1 = new THREE.Quaternion(), Qp = new THREE.Quaternion(), Qc = new THREE.Quaternion(), Qh = new THREE.Quaternion(), tmp = new THREE.Matrix4();
  api.pose = (P, f = {}) => {
    const hip = V(P.x || 0, HIP + (P.y || 0), P.z || 0); Qp.setFromEuler(E.set((P.lean || 0) * .35, (P.twist || 0) * .3, (P.side || 0) * .3, 'YXZ')); Qc.setFromEuler(E.set(P.lean || 0, P.twist || 0, P.side || 0, 'YXZ'));
    const ax = V(1).applyQuaternion(Qc), az = V(0, 0, 1).applyQuaternion(Qc), up0 = V(0, 1).applyQuaternion(Qp), up1 = V(0, 1).applyQuaternion(Qc), px = V(1).applyQuaternion(Qp), pz = V(0, 0, 1).applyQuaternion(Qp);
    const mid = hip.clone().addScaledVector(up0, CHEST * .5), ch = mid.clone().addScaledVector(up1, CHEST * .5);
    // torso
    const at = k => hip.clone().multiplyScalar((1 - k) * (1 - k)).addScaledVector(mid, 2 * k * (1 - k)).addScaledVector(ch, k * k), R = [], lowC = o.bottom === 'saree' ? SK : TP;
    const ring = (k, rx, rz, col, dy = 0) => R.push({ c: at(Math.max(0, Math.min(1, k))).addScaledVector(up1, dy), x: px.clone().lerp(ax, k).normalize(), y: pz.clone().lerp(az, k).normalize(), rx: rx * W, ry: rz * (.6 + .4 * W), col });
    ring(0, .01, .01, BT, -.12); ring(0, .125, .1, BT, -.1); ring(0, .158, .122, BT, -.05); ring(0, .176, .138, lowC, -.055); ring(.2, .155, .121, lowC); if (o.bottom === 'saree') ring(.4, .136, .117, SK); ring(.41, o.bottom === 'saree' ? .142 : .15, .119, TP); ring(.7, .17, .127, TP); ring(.9, .186, .124, TP); ring(1, .202, .108, TP, .022); ring(1, .158, .092, TP, .056); ring(1, .112, .08, TP, .074); ring(1, .072, .066, TP, .088); ring(1, .01, .01, TP, .09);
    torso.set(R); chest.position.copy(ch); chest.quaternion.copy(Qc);
    // head
    const [hy = 0, hp = 0, hr = 0] = P.head || []; Qh.copy(Qc).slerp(Q1.identity(), .45).multiply(Q1.setFromEuler(E.set(hp, hy, hr, 'YXZ'))); const nb = ch.clone().addScaledVector(up1, .055), hc = ch.clone().addScaledVector(up1, .1).add(V(0, .175, .018).applyQuaternion(Qh)); head.position.copy(hc); head.quaternion.copy(Qh); head.scale.setScalar(1.1);
    const nx = V(1).applyQuaternion(Qh), nz = V(0, 0, 1).applyQuaternion(Qh); neck.set([{ c: nb, x: ax, y: az, rx: .064, ry: .062, col: SK }, { c: nb.clone().lerp(hc, .35), x: nx, y: nz, rx: .053, ry: .053, col: SK }, { c: nb.clone().lerp(hc, .7), x: nx, y: nz, rx: .058, ry: .058, col: SK }]);
    head.face(f.face || P.face || 'smile', { gaze: f.gaze || P.gaze || [0, 0], blink: f.blink || 0, talk: f.talk || 0 });
    // arms
    [P.L, P.R].forEach((h, i) => {
      const s = i ? -1 : 1, a = ch.clone().add(V(s * .138 * W, .004, 0).applyQuaternion(Qc)); h ||= { h: [s * .25, -.5, .04] };
      const tg = h.w ? body.worldToLocal(h.w.clone()) : ch.clone().add(V(...h.h).applyQuaternion(Qc)), pole = V(...(h.pole || [s * .55, -.35, -.75])).applyQuaternion(Qc), k = reach(a, tg, UP, FO, pole), sl = o.sleeve, cuff = sl >= 1 ? .97 : sl;
      const rad = q => lerp(.072, .041, Math.pow(q, .62)) * (.55 + .45 * W) , pr = [[0, .03, TP], [.01, .062, TP]]; for (const q of [.1, .2, .32, .44, .5, .56, .68]) pr.push([q * 1, rad(q) * (q < cuff ? 1.08 : .88), q < cuff ? TP : SK]);
      if (sl >= 1) pr.push([.8, rad(.8) * 1.08, TP], [.95, rad(.95) * 1.12, TP], [.955, rad(.95) * 1.12, TP], [.956, .03, SK], [.98, .029, SK], [1, .027, SK]);
      else { pr.splice(0, pr.length, [0, .03, TP], [.01, .062, TP], [.1, rad(.1) * 1.08, TP], [.2, rad(.2) * 1.12, TP], [cuff, rad(cuff) * 1.2, TP], [cuff + .001, rad(cuff) * 1.18, TP], [cuff + .002, rad(cuff) * .88, SK], ...[.44, .5, .56, .68, .8, .9, .96, 1].map(q => [q, rad(q) * .84, SK])); }
      arms[i].set(limbRings(a, k.j, k.e, k.side, pr));
      const H = hands[i], dir = k.e.clone().sub(k.j).normalize(); H.position.copy(k.e).addScaledVector(dir, .004); // the palm faces h.palm, or inward
      const pal = V(...(h.palm || [-s * 1, 0, .25])).applyQuaternion(Qc), fz = pal.addScaledVector(dir, -pal.dot(dir)).normalize(), fy = dir.clone().negate(), fx = fy.clone().cross(fz); H.quaternion.setFromRotationMatrix(tmp.makeBasis(fx, fy, fz)); if (h.bend) H.rotateX(h.bend); H.grip(h.grip); H.scale.setScalar(1.12);
    });
    // legs
    const F = [];
    [P.FL, P.FR].forEach((q, i) => {
      const s = i ? -1 : 1, [fx, fy, fz, yaw = s * .22, pit = 0] = q || [s * .1, 0, 0], a = hip.clone().add(V(s * .083 * W, -.02, 0).applyQuaternion(Qp)), an = V(fx, fy + .075, fz), k = reach(a, an, TH, SH, V(s * .02 + Math.sin(yaw) * .35, .05, 1)); F.push(k.e);
      const end = o.bottom === 'pants' ? .97 : o.bottom === 'shorts' ? .52 : .01, rad = u => lerp(.09, .05, Math.pow(u, .85)) * (.45 + .55 * W), B = skirt ? SK : BT, pr = end > .9 ? [[0, .03, B], [.005, .07, B], [.1, .083 * W, B], [.22, rad(.2) * 1.05, B], [.34, rad(.34) * 1.05, B], [.44, rad(.44) * 1.07, B], [.5, rad(.5) * 1.08, B], [.56, rad(.56) * 1.08, B], [.68, rad(.68) * 1.08, B], [.8, rad(.8) * 1.12, B], [.96, .059, B], [.962, .057, B], [.964, .034, SK], [.985, .034, SK], [1, .03, SK]]
        : skirt ? [0, .01, .1, .2, .3, .4, .5, .58, .66, .72, .8, .86, .92, .96, 1].map(u => [u, u < .6 ? .035 : u < .9 ? .034 + .018 * Math.sin((u - .58) * 9.5) : .034, SK])
        : [[0, .03, B], [.005, .07, B], [.1, .083 * W, B], [.22, rad(.2) * 1.06, B], [.34, rad(.34) * 1.1, B], [.44, rad(.44) * 1.16, B], [end > .1 ? .52 : .46, rad(.5) * 1.22, B], [end > .1 ? .522 : .47, rad(.5) * 1.18, B], [end > .1 ? .524 : .5, rad(.5) * .84, SK], [.58, rad(.58) * .84, SK], [.68, rad(.68) * .9, SK], [.78, rad(.78) * .88, SK], [.9, .037, SK], [.96, .034, SK], [1, .034, SK]];
      legs[i].set(limbRings(a, k.j, k.e, k.side, pr)); const ft = feet[i]; ft.position.copy(k.e).add(V(0, -.075, 0)); ft.rotation.set(pit, yaw, 0, 'YXZ');
    });
    if (sk) { // skirt: waist to hem, wide enough for both feet
      const lo = o.bottom === 'saree' ? .035 : o.bottom === 'dhoti' ? .3 : .2, m = F[0].clone().add(F[1]).multiplyScalar(.5), sx = Math.abs(F[0].x - F[1].x) / 2, sz = Math.abs(F[0].z - F[1].z) / 2, S = [], bd = C(o.border || o.bottomColor), kn = hip.clone().lerp(m, .5); kn.z += Math.max(0, .84 - hip.distanceTo(m)) * 1.1;
      for (let i = 0; i < 11; i++) { const k = Math.min(1, i / 9), y = lerp(hip.y + .035, m.y - .075 + lo, k), c = k < .5 ? hip.clone().lerp(kn, k * 2) : kn.clone().lerp(m, k * 2 - 1); c.y = y; const fl = .165 * W + .03 * k; S.push({ c, x: V(1), y: V(0, 0, -1), rx: Math.max(fl, sx + .075) * (i === 10 ? .9 : 1), ry: Math.max(.132 + .035 * k, sz * k + .118), col: i >= 9 ? bd : BT }); }
      if (o.bottom !== 'lungi') { S[8].c.y = S[9].c.y + .055; S[8].col = bd; S[7].c.y = S[9].c.y + .057; } sk.set(S);
    }
    return api;
  };
  api.pose(POSE.idle(0)); return api;
}

// ---------- poses ----------
const S = Math.sin, both = (x, y, z, o = {}) => ({ L: { h: [x, y, z], ...o, pole: o.pole && [o.pole[0], o.pole[1], o.pole[2]], palm: o.palm }, R: { h: [-x, y, z], ...o, pole: o.pole && [-o.pole[0], o.pole[1], o.pole[2]], palm: o.palm && [-o.palm[0], o.palm[1], o.palm[2]] } });
export const POSE = {
  idle: (t = 0) => ({ y: S(t * 2.4) * .004 - .004, side: S(t * 1.3) * .012, head: [S(t * .9) * .08, 0, 0], ...both(.212, -.5, .05 + S(t * 1.7) * .006) }),
  hips: (t = 0) => ({ y: -.004, side: S(t * 1.5) * .015, head: [0, -.04, 0], ...both(.172, -.365, .07, { pole: [1, 0, -.35], palm: [-1, 0, .1] }), FL: [.14, 0, 0], FR: [-.14, 0, 0] }),
  despair: (t = 0) => ({ y: -.03, lean: .05, side: S(t * 7) * .05, head: [S(t * 7) * .1, .05, 0], ...both(.15, .34, .02, { pole: [1, .15, .1], palm: [-1, -.4, 0] }), FL: [.13, 0, 0], FR: [-.13, 0, 0] }),
  cheer: (t = 0) => { const j = Math.abs(S(t * 7)); return { y: j * .1 - .03, head: [0, -.16, S(t * 7) * .05], ...both(.27 + S(t * 14) * .03, .46, .06, { pole: [1, 0, .1], palm: [0, 0, 1] }), FL: [.13, Math.max(0, j * .1 - .01), 0], FR: [-.13, Math.max(0, j * .1 - .01), 0] }; },
  clap: (t = 0) => { const k = .035 + .09 * Math.abs(S(t * 11)); return { y: -.01 + .012 * S(t * 11), head: [0, -.08, 0], ...both(k, -.12, .33, { pole: [1, -.5, -.2], palm: [-1, 0, 0] }) }; },
  point: (t = 0, up = .05) => ({ head: [-.25, -.1, 0], twist: -.1, L: { h: [.235, -.5, .05] }, R: { h: [-.47, up, .14], pole: [-.4, -1, -.3], palm: [0, -1, .3] } }),
  salute: (t = 0) => ({ head: [0, -.05, 0], L: { h: [.235, -.5, .03] }, R: { h: [-.14, .27, .13], pole: [-1, .1, .2], palm: [.2, -1, .3] } }),
  wave: (t = 0) => ({ side: .04, head: [0, -.06, .08], L: { h: [.235, -.5, .04] }, R: { h: [-.3 + S(t * 12) * .07, .36, .12], pole: [-1, -.3, 0], palm: [0, 0, 1] } }),
  brace: (t = 0) => ({ y: -.09, lean: .35, head: [0, -.25, 0], ...both(.16, -.05, .4, { pole: [1, -.4, 0], palm: [0, 0, 1] }), FL: [.13, 0, .2], FR: [-.13, 0, -.28] }),
  // leaning back on a rope; slip (0..1) lets the feet run on the spot. Give the hands world targets with hold().
  pull: (t = 0, slip = 0) => ({ y: -.2 + S(t * 9) * .015, z: -.24, lean: -.42 + S(t * 9) * .04, head: [0, .18, 0], ...both(.05, -.1, .46, { pole: [1, -.6, 0], grip: 1, palm: [-1, 0, 0] }), FL: [.12, Math.max(0, S(t * 17)) * .1 * slip, .34 + S(t * 17) * .13 * slip, .1, -.12], FR: [-.12, Math.max(0, -S(t * 17)) * .1 * slip, .12 - S(t * 17) * .13 * slip, -.1, -.12] }),
  walk: (t = 0, sp = 1.5) => { const a = t * sp * 6.283, f = s => [s * .085, Math.max(0, S(a + (s > 0 ? 0 : Math.PI))) * .11, -Math.cos(a + (s > 0 ? 0 : Math.PI)) * .26, s * .08, 0]; return { y: -.035 + Math.abs(S(a)) * .03, lean: .06, twist: Math.cos(a) * .1, head: [0, 0, 0], L: { h: [.23, -.47, .05 + Math.cos(a) * .2] }, R: { h: [-.23, -.47, .05 - Math.cos(a) * .2] }, FL: f(1), FR: f(-1) }; },
  squat: (t = 0) => ({ y: -.5, z: -.1, lean: .35, head: [0, -.25, 0], ...both(.12, -.35, .34), FL: [.16, 0, .05], FR: [-.16, 0, .02] }),
  sit: (t = 0) => ({ y: -.4, lean: -.03, head: [0, 0, 0], ...both(.13, -.4, .28, { palm: [0, -1, 0] }), FL: [.11, 0, .42], FR: [-.11, 0, .42] })
};
export const hold = (p, L, R, o = {}) => ({ ...p, L: { ...p.L, w: L, ...o }, R: { ...p.R, w: R, ...o } });
export function blend(a, b, k) { // move from one pose to another (0..1); hands must not use world targets
  if (k <= 0) return a; if (k >= 1) return b; k = k * k * (3 - 2 * k); const o = { ...b }; const n = (x = 0, y = 0) => lerp(x, y, k), arr = (x, y, d) => (y || d).map((_, i) => n((x || d)[i] ?? d[i], (y || d)[i] ?? d[i]));
  for (const q of ['x', 'y', 'z', 'lean', 'side', 'twist']) o[q] = n(a[q], b[q]); o.head = arr(a.head, b.head, [0, 0, 0]); o.FL = arr(a.FL, b.FL, [.1, 0, 0, .22, 0]); o.FR = arr(a.FR, b.FR, [-.1, 0, 0, -.22, 0]);
  for (const [q, s] of [['L', 1], ['R', -1]]) { const A = a[q] || { h: [s * .25, -.5, .04] }, B = b[q] || { h: [s * .25, -.5, .04] }, dp = [s * .55, -.35, -.75], dq = [-s, 0, .25]; o[q] = { h: arr(A.h, B.h, [0, 0, 0]), pole: arr(A.pole, B.pole, dp), palm: arr(A.palm, B.palm, dq), grip: k > .5 ? B.grip : A.grip }; }
  return o;
}
export const blink = (t, seed = 0) => { const k = (t + seed * 1.7) % 2.9; return k < .07 || (k > .1 && k < .13) ? .9 : 0; };

// ---------- the family: the same people in every video, so viewers know them ----------
export const LOOK = {
  nanna: { top: '#d8231f', bottomColor: '#1d3a7a', moustache: 1 },                                                     // the hero ("meeru")
  mestri: { top: '#d8231f', bottomColor: '#1d3a7a', moustache: 1, hat: 'helmet', vest: '#ff7a1a' },                    // the hero on a building site
  chinnu: { size: .74, top: '#39b21c', bottom: 'shorts', bottomColor: '#c9a13c', sleeve: .42, skin: '#a46c47' },       // the boy
  amma: { hair: 'bun', bindi: 1, top: '#0f8f86', sleeve: .34, bottom: 'saree', bottomColor: '#ef5a1c', border: '#ffc933', pallu: '#ef5a1c', size: .95, wide: .95 },
  tatayya: { hair: 'bald', hairColor: '#b9b6b0', top: '#f6f2e6', sleeve: .4, bottom: 'lungi', bottomColor: '#2f6fd0', moustache: 1, towel: '#e04a3a', size: .93, skin: '#8f5a39' },
  captain: { hat: 'captain', top: '#f4f4ee', bottomColor: '#f0efe6', moustache: 1, wide: 1.14, buttons: '#d9a520', shoes: '#20242e', skin: '#8d5838' },
  babai: { top: '#1f9aa0', sleeve: .4, bottom: 'dhoti', bottomColor: '#f6f3ea', border: '#d8231f', moustache: 1, wide: 1.1 },
  ravi: { top: '#2b5fd6', bottomColor: '#2a2f3c' },                                                                        // the two friends of the last lines
  seenu: { top: '#16a59b', bottomColor: '#4b3728', skin: '#8f5a39', glasses: 1 },
  officer: { top: '#a8cdec', bottomColor: '#20283a', glasses: 1, shoes: '#1a1a1a' }
};
