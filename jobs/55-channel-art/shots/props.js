// Shared helpers (from job 02): canvas textures, signs, stickman actors, crowd, tubes, dots, puffs, shot runner.
import * as THREE from 'three';
import * as Wd from '/lib/world.js';
import * as T from '/lib/tex.js';
import { setCardTex } from '/lib/sets.js';
export { THREE, Wd, T };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .55, ...o });
export const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
export const box = (w, h, d, c, x, y, z, o) => mesh(new THREE.BoxGeometry(w, h, d), M(c, o), x, y, z);
export const cyl = (r, h, c, x, y, z, o) => mesh(new THREE.CylinderGeometry(r, r, h, 28), M(c, o), x, y, z);
export const clamp01 = u => Math.max(0, Math.min(1, u));
export const popIn = (t, at, d = .22) => { const u = clamp01((t - at) / d); return u <= 0 ? .0001 : u >= 1 ? 1 : 1 + .25 * Math.sin(u * Math.PI) - (1 - u); };
const TEAL = '#12a38f';

export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export function rr(g, x, y, w, h, r, fill, stroke, lw = 10) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
export function txt(g, s, x, y, px, color = '#fff', max) { g.fillStyle = color; g.font = `900 ${px}px Montserrat`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y, max); }
export function sign(text, w, h, { bg = '#12806f', fg = '#fff', px = 150 } = {}) {
  const t = canvasTex(1024, Math.round(1024 * h / w), (g, W, H) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, W, H); g.fillStyle = bg; g.fillRect(16, 16, W - 32, H - 32); const L = text.split('\n'); L.forEach((s, i) => txt(g, s, W / 2, H * (i + .5) / L.length + 4, px, fg, W - 90)); });
  const g = new THREE.Group(); g.add(box(w + .1, h + .1, .1, '#3a3f44', 0, 0, -.06)); g.add(mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: '#fff', emissiveMap: t, emissiveIntensity: .12 }), 0, 0, .01)); return g;
}
// transparent flat picture (hidden from the AO pass)
export function decal(tex, w, h, { lit = .75, opacity = 1 } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, color: new THREE.Color(lit, lit, lit) })); m.userData.billboard = true; return m;
}

// clean blue gradient sky (the physical Sky blows out near the horizon in these angles)
export function blueSky(stage) {
  const { scene } = stage; scene.children.filter(o => o.material?.uniforms?.turbidity).forEach(o => scene.remove(o));
  const t = canvasTex(8, 512, (g, W, H) => { const k = g.createLinearGradient(0, 0, 0, H); k.addColorStop(0, '#1f66c8'); k.addColorStop(.32, '#4b97e8'); k.addColorStop(.5, '#a9d4f7'); k.addColorStop(.62, '#7ab6ee'); k.addColorStop(1, '#4b8fd8'); g.fillStyle = k; g.fillRect(0, 0, W, H); });
  const m = new THREE.Mesh(new THREE.SphereGeometry(1300, 32, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; m.userData.billboard = true; scene.add(m);
}
export function clouds(stage, n) { blueSky(stage); Wd.clouds(stage.scene, n); stage.scene.children.forEach(o => { if (o.isSprite) { o.userData.billboard = true; o.material.color.set('#ffffff'); } }); }

// ---------- characters ----------
export const WHO = {
  engineer: { hair: 'none', hat: 'cap', hatColor: '#ffb703', shirt: '#ff7a1a', vest: true },
  boss: { hair: 'grey', shirt: '#cfe0f5', tie: true },
  babai: { hair: 'grey', shirt: '#e9b949', buttons: true, mouth: 'tache' },
  pilot: { hair: 'none', hat: 'police', shirt: '#ffffff', tie: true },
  lady: { hair: 'bob', hairColor: '#2c1b12', shirt: '#d6336c' },
  guy: { hair: 'side', hairColor: '#3a2a1a', shirt: '#3b82c4', buttons: true },
  worker: { hair: 'none', hat: 'cap', hatColor: '#2563eb', shirt: '#c6f03a', vest: true },
};
export async function actor(stage, who, variants, [x, y, z], h = 2.1, lit = .36, parent) {
  const tx = {}; for (const k in variants) tx[k] = await Wd.stickTexture((window.DRESS || (o => o))({ ...WHO[who], ...variants[k] }));
  const first = Object.keys(variants)[0]; const card = Wd.stickCard(tx[first], { height: h, selfLit: lit }); card.position.set(x, y, z); (parent || stage.scene).add(card);
  const a = { card, tx, set: k => setCardTex(card, tx[k]), y0: y, bob(t, amp = .02, f = 7) { card.position.y = y + Math.abs(Math.sin(Math.floor(t * 12) / 12 * f)) * amp; } };
  (stage.actors ||= []).push(a); return a;
}
const SH = ['#e63946', '#457b9d', '#f4a261', '#2a9d8f', '#8338ec', '#ffbe0b', '#d6336c', '#6a994e'];
export async function crowd(stage, n, { cx = 0, cz = 0, w = 7, rows = 3, happy = false, y = 0, dz = 1.1 } = {}) {
  const tex = [];
  for (let i = 0; i < 9; i++) tex.push(await Wd.stickTexture({ shirt: SH[i % 8], hair: ['side', 'bob', 'grey', 'none'][i % 4], hairColor: ['#2c1b12', '#5a3820', '#111', '#8b5a2b'][(i * 3) % 4], hat: i % 4 === 3 ? 'flat' : 'none', hatColor: '#4a5568', eyes: happy ? 'happy' : i % 2 ? 'wide' : 'dot', brow: happy ? 'up' : 'angry', mouth: happy ? 'grin' : 'shout', pose: happy ? ['wave', 'shrug'][i % 2] : ['point', 'wave', 'hips'][i % 3] }));
  const out = []; for (let i = 0; i < n; i++) { const r = i % rows, k = Math.floor(i / rows), per = Math.ceil(n / rows);
    const c = Wd.stickCard(tex[(i * 5) % 9], { height: 2 + ((i * 7) % 5) * .06, selfLit: .36 }); c.position.set(cx + ((k + .5) / per - .5) * w + (r % 2 ? .5 : 0), y, cz - r * dz); stage.scene.add(c); out.push(c); (stage.actors ||= []).push({ card: c }); }
  return { cards: out, tick(t, amp = .14) { out.forEach((c, i) => c.position.y = y + Math.abs(Math.sin(Math.floor(t * 12) / 12 * 8 + i * 1.7)) * amp); } };
}

// ---------- airliner (nose +x, 28 m, wheels at y = 0) ----------
export const AIR_Y = 3.3;
function fuselage(phi0 = Math.PI / 2, phiL = Math.PI * 2, map = null) {
  const pts = [], N = 70; for (let i = 0; i <= N; i++) { const x = -14 + 28 * i / N; let r = 2; if (x > 9) r = 2 * Math.pow(Math.max(0, 1 - ((x - 9) / 5) ** 2), .55); if (x < -4) r = 2 - 1.75 * Math.pow((-4 - x) / 10, 1.35); pts.push(new THREE.Vector2(Math.max(.01, r), x)); }
  const g = new THREE.LatheGeometry(pts, 64, phi0, phiL); g.rotateZ(-Math.PI / 2);
  const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i); uv.setXY(i, (x + 14) / 28, 1 - uv.getX(i)); if (x < -4) p.setY(i, p.getY(i) + 1.25 * Math.pow((-4 - x) / 10, 1.5)); if (x > 9) p.setY(i, p.getY(i) - .5 * ((x - 9) / 5) ** 2); }
  g.computeVertexNormals(); return g;
}
export function airliner({ gear = true, night = false } = {}) {
  const g = new THREE.Group();
  const map = canvasTex(4096, 2048, (c, W, H) => {
    c.fillStyle = '#f7f7f4'; c.fillRect(0, 0, W, H); c.fillStyle = '#c9ced3'; c.fillRect(0, 0, W, 210); c.fillRect(0, H - 210, W, 210);
    for (const s of [0, 1]) { c.save(); if (s) { c.translate(W, 512); c.rotate(Math.PI); } else c.translate(0, 1536);
      const X = m => s ? W - (m + 14) / 28 * W : (m + 14) / 28 * W;
      c.fillStyle = TEAL; c.fillRect(0, 60, W, 95); c.fillStyle = '#ffb703'; c.fillRect(0, 165, W, 26);
      for (let m = -8.5; m < 8; m += .82) rr(c, X(m) - 24, -52, 48, 74, 22, night ? '#ffd890' : '#27435f', '#aab4bd', 7);
      for (const m of [-10, 8.9]) rr(c, X(m) - 62, -120, 124, 290, 24, null, '#7d8790', 7);
      txt(c, 'GAALI AIRWAYS', X(2.2), -165, 150, '#0d6b5e');
      c.fillStyle = '#16202c'; c.beginPath(); const q = [[10.5, -150], [11.9, -110], [12.1, -215], [10.9, -290]]; q.forEach(([m, y]) => c.lineTo(X(m), y)); c.fill(); c.beginPath();[[12.05, -110], [12.9, -90], [12.75, -330], [12.2, -260]].forEach(([m, y]) => c.lineTo(X(m), y)); c.fill();
      c.restore(); } });
  const skin = o => new THREE.MeshPhysicalMaterial({ roughness: .35, metalness: .05, clearcoat: .6, side: THREE.DoubleSide, emissive: night ? '#223355' : '#000', ...o });
  const b = new THREE.Group(); b.position.y = AIR_Y; g.add(b); g.userData.body = b;
  b.add(mesh(fuselage(), skin({ map })));
  const ws = new THREE.Shape(); ws.moveTo(3.2, 0); ws.lineTo(-2.4, 0); ws.lineTo(-5.4, 13); ws.lineTo(-4, 13.2); ws.closePath();
  const wg = new THREE.ExtrudeGeometry(ws, { depth: .26, bevelEnabled: true, bevelSize: .08, bevelThickness: .06 }); wg.rotateX(Math.PI / 2);
  const hs = new THREE.Shape(); hs.moveTo(-9.6, 0); hs.lineTo(-12.6, 0); hs.lineTo(-14.2, 4.6); hs.lineTo(-13.2, 4.7); hs.closePath(); const hg = new THREE.ExtrudeGeometry(hs, { depth: .16, bevelEnabled: false }); hg.rotateX(Math.PI / 2);
  for (const s of [1, -1]) {
    const w = mesh(wg, skin({ color: '#dfe4e8' }), 0, -.7, s * 1.2); w.scale.z = s; w.rotation.x = -s * .07; b.add(w);
    const h = mesh(hg, skin({ color: TEAL }), 0, .95, s * .4); h.scale.z = s; b.add(h);
    const e = new THREE.Group(); e.position.set(1.6, -1.95, s * 5); const nac = mesh(new THREE.CylinderGeometry(.62, .85, 3, 32), skin({ color: TEAL })); nac.rotation.z = Math.PI / 2; const nac2 = nac; nac2.scale.y = -1; e.add(nac2);
    const ring = mesh(new THREE.TorusGeometry(.82, .1, 12, 36), M('#e4e8ec', { metalness: .8, roughness: .25 }), 1.5, 0, 0); ring.rotation.y = Math.PI / 2; e.add(ring);
    const fan = mesh(new THREE.CircleGeometry(.78, 32), M('#20262c'), 1.46, 0, 0); fan.rotation.y = Math.PI / 2; e.add(fan); const sp = mesh(new THREE.ConeGeometry(.25, .4, 20), M('#eee'), 1.6, 0, 0); sp.rotation.z = -Math.PI / 2; e.add(sp);
    e.add(box(1.8, 1, .18, '#dfe4e8', -.5, .75, 0)); b.add(e);
  }
  const fs = new THREE.Shape(); fs.moveTo(-8.6, 1.5); fs.lineTo(-13.6, 1.2); fs.lineTo(-14.4, 6.6); fs.lineTo(-12.6, 6.6); fs.closePath(); const fin = mesh(new THREE.ExtrudeGeometry(fs, { depth: .22, bevelEnabled: true, bevelSize: .05, bevelThickness: .05 }), skin({ color: TEAL }), 0, 0, -.11); b.add(fin);
  if (gear) for (const [x, z, n] of [[9, 0, .5], [-1.4, 1.7, .62], [-1.4, -1.7, .62]]) { b.add(cyl(.12, 1.7, '#9aa3ab', x, -2.1, z, { metalness: .7 })); for (const d of [-.25, .25]) { const w = cyl(n, .3, '#17181a', x, -3.3 + n, z + d); w.rotation.x = Math.PI / 2; b.add(w); const r = cyl(n * .5, .33, '#cfd4d8', x, -3.3 + n, z + d); r.rotation.x = Math.PI / 2; b.add(r); } }
  return g;
}

// ---------- toilets ----------
export function toilet(kind = 'plane') { // front = +z, base y = 0, seat at y = .62
  const g = new THREE.Group(); const plane = kind === 'plane';
  const body = plane ? M('#aeb7bf', { metalness: .55, roughness: .3, side: THREE.DoubleSide }) : new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .15, clearcoat: 1, side: THREE.DoubleSide });
  const L = [[.2, 0], [.24, .04], [.19, .2], [.24, .36], [.4, .54], [.42, .6], [.36, .61], [.3, .48], [.16, .34], [.06, .3], [.001, .3]].map(a => new THREE.Vector2(...a));
  const bowl = mesh(new THREE.LatheGeometry(L, 40), body); bowl.scale.z = 1.2; g.add(bowl);
  if (plane) { g.add(box(1.0, .56, .5, '#dfe3e6', 0, .28, -.32)); }
  const seat = mesh(new THREE.TorusGeometry(.36, .055, 12, 44), M(plane ? '#f4f5f6' : '#f8f8f8', { roughness: .3 }), 0, .63, 0); seat.rotation.x = -Math.PI / 2; seat.scale.set(1, 1.2, .7); g.add(seat);
  const lid = mesh(new THREE.CylinderGeometry(.4, .4, .05, 40), M(plane ? '#eceff1' : '#fafafa', { roughness: .3 }), 0, 1.08, -.5); lid.rotation.x = Math.PI / 2 - .12; lid.scale.z = 1.15; g.add(lid);
  const hole = mesh(new THREE.CircleGeometry(.12, 24), M('#0b0d10'), 0, .325, 0); hole.rotation.x = -Math.PI / 2; g.add(hole);
  if (!plane) { g.add(box(.9, .7, .32, '#ffffff', 0, 1.0, -.74, { roughness: .2 })); g.add(box(.96, .07, .38, '#f2f2f2', 0, 1.38, -.74)); g.add(cyl(.06, .05, '#c9ced3', .2, 1.43, -.74, { metalness: .9 }));
    const w = mesh(new THREE.CircleGeometry(.29, 32), M('#3fb6ff', { roughness: .05, emissive: '#1580d8', emissiveIntensity: .35 }), 0, .47, 0); w.rotation.x = -Math.PI / 2; w.scale.y = 1.2; g.add(w); g.userData.water = w; }
  return g;
}
export function waterTank(r, len, label = 'WATER') { // axis x
  const g = new THREE.Group(); const t = canvasTex(1024, 1024, (c, W, H) => { const k = c.createLinearGradient(0, 0, 0, H); k.addColorStop(0, '#49b8ff'); k.addColorStop(1, '#1c7fe0'); c.fillStyle = k; c.fillRect(0, 0, W, H); });
  const b = mesh(new THREE.CylinderGeometry(r, r, len, 40), new THREE.MeshPhysicalMaterial({ map: t, roughness: .2, clearcoat: 1 })); b.rotation.z = Math.PI / 2; g.add(b);
  const lb = decal(canvasTex(1024, 360, c => { rr(c, 10, 10, 1004, 340, 60, '#ffffff', '#1c1612', 16); txt(c, label, 512, 190, 250, '#1c7fe0'); }), len * .62, len * .62 * .352, { lit: .9 }); lb.position.set(0, 0, r + .03); g.add(lb);
  for (const s of [-1, 1]) { const k = mesh(new THREE.TorusGeometry(r + .01, r * .06, 10, 44), M('#dfe5ea', { metalness: .7, roughness: .3 }), s * len * .47, 0, 0); k.rotation.y = Math.PI / 2; g.add(k); } return g;
}
export function tube(pts, r, color, o = {}) { const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'catmullrom', .2); const m = mesh(new THREE.TubeGeometry(c, 90, r, 18), M(color, { metalness: .6, roughness: .28, ...o })); m.userData.curve = c; return m; }

// ---------- puffs / air dots ----------
const puffTex = col => canvasTex(128, 128, g => { const k = g.createRadialGradient(64, 64, 4, 64, 64, 62); k.addColorStop(0, col + 'e0'); k.addColorStop(.55, col + '88'); k.addColorStop(1, col + '00'); g.fillStyle = k; g.fillRect(0, 0, 128, 128); });
export function puffs(scene, n, color = '#7ec92f', size = .7) { const t = puffTex(color); const a = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); s.scale.setScalar(size); s.userData.billboard = true; scene.add(s); a.push(s); } return a; }
export function dots(scene, n, { r = .06, color = '#9be7ff', glow = .9 } = {}) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), M(color, { emissive: color, emissiveIntensity: glow, roughness: .4 }), n); m.frustumCulled = false; m.userData.billboard = true; scene.add(m);
  const o = new THREE.Object3D(); return { m, put(i, x, y, z, s = 1) { o.position.set(x, y, z); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.instanceMatrix.needsUpdate = true; } };
}
export const h1 = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

// ---------- lavatory: open-front set, camera on +z. Flush button on the left wall side, door on the right ----------
export function lav(stage) {
  const { scene } = stage; const g = new THREE.Group(); scene.add(g); const ns = m => { m.castShadow = false; return m; };
  const panel = canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#e9e4d6'; c.fillRect(0, 0, W, H); c.fillStyle = '#cfc8b6'; for (const x of [0, 256]) c.fillRect(x, 0, 6, H); c.fillStyle = TEAL; c.fillRect(0, 372, W, 26); c.fillStyle = '#d3cdbd'; c.fillRect(0, 398, W, 114); });
  const wall = (w, d = 0) => new THREE.MeshStandardMaterial({ map: panel, roughness: .6, emissive: '#fff', emissiveMap: panel, emissiveIntensity: .16 + d });
  g.add(ns(mesh(new THREE.BoxGeometry(3.2, 4, .1), wall(), 0, 2, -1.05)));
  g.add(ns(mesh(new THREE.BoxGeometry(.1, 4, 3), wall(), -1.5, 2, .4)));
  g.add(ns(box(3.2, .1, 4.5, '#5b6670', 0, -.05, 1)));
  g.add(ns(box(3.2, .08, 2.6, '#f2efe6', 0, 3.9, .2)));
  const t = toilet('plane'); t.position.set(0, 0, -.45); g.add(t);
  const win = ns(mesh(new THREE.CircleGeometry(.36, 30), new THREE.MeshBasicMaterial({ color: '#8cc9ff' }), -.75, 2.45, -.98)); win.scale.set(.85, 1.15, 1); g.add(win); const fr = ns(mesh(new THREE.TorusGeometry(.36, .05, 10, 30), M('#fff'), -.75, 2.45, -.98)); fr.scale.set(.85, 1.15, 1); g.add(fr);
  // flush button
  const panelG = new THREE.Group(); g.add(panelG); panelG.add(ns(box(.46, .56, .06, '#cdd4da', -1.02, 1.5, -.96, { metalness: .5 }))); const lab = decal(canvasTex(256, 80, c => { rr(c, 0, 0, 256, 80, 12, '#123'); txt(c, 'FLUSH', 128, 44, 60); }), .4, .125, { lit: 1 }); lab.position.set(-1.02, 1.7, -.92); panelG.add(lab);
  const btn = cyl(.12, .1, '#1e88ff', -1.02, 1.46, -.9, { emissive: '#1e88ff', emissiveIntensity: .7 }); btn.rotation.x = Math.PI / 2; panelG.add(btn);
  // door on the right side
  const door = new THREE.Group(); door.position.set(1.42, 0, .1); door.add(ns(mesh(new THREE.BoxGeometry(.1, 3.2, 1.7), M('#8fb8c9', { emissive: '#8fb8c9', emissiveIntensity: .18 }), 0, 1.6, 0))); door.add(ns(box(.1, 3.3, .08, '#59636b', -.02, 1.65, -.88))); const hd = cyl(.035, .6, '#e6eaee', -.16, 1.5, -.35, { metalness: .9, roughness: .2 }); door.add(hd); g.add(door);
  g.add(ns(mesh(new THREE.BoxGeometry(.1, 4, 1), wall(), 1.5, 2, -.7)));
  return { g, toilet: t, btn, door, panel: panelG };
}

// ---------- airport ----------
export function airport(stage, { night = false, plane = true, hq = true } = {}) {
  const { scene } = stage; const tar = T.pavement(); tar.repeat.set(90, 90); tar.needsUpdate = true;
  const gr = mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshStandardMaterial({ map: tar, color: night ? '#8d93a0' : '#b4b8c0', roughness: .95 })); gr.rotation.x = -Math.PI / 2; gr.castShadow = false; scene.add(gr);
  const line = (w, d, x, z, c = '#f2c230') => { const m = mesh(new THREE.PlaneGeometry(w, d), M(c, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), x, .03, z); m.rotation.x = -Math.PI / 2; m.castShadow = false; scene.add(m); };
  line(200, .3, 0, 3.4); line(.3, 60, -7, -18); line(.3, 60, 8, -18);
  if (!night) clouds(stage, 16);
  const out = {};
  if (hq) {
    const b = Wd.building({ w: 26, d: 12, floors: 4, night, p: { wall: '#1fae96', style: 'paint', frame: '#f3f0e6' }, awning: ['#ffb703', '#f4f1ea'] }); b.position.set(0, 0, -62); scene.add(b);
    const s = sign('GAALI AIRWAYS', 17, 2.7, { px: 118 }); s.position.set(0, 17, -56); scene.add(s);
    const tw = new THREE.Group(); tw.add(cyl(1.5, 20, '#ece6d8', 0, 10, 0)); tw.add(mesh(new THREE.CylinderGeometry(3.4, 2.4, 3, 12), M('#23415e', { metalness: .4, roughness: .15 }), 0, 21, 0)); tw.add(cyl(3.6, .6, '#f3f0e6', 0, 22.8, 0)); tw.position.set(-19, 0, -66); scene.add(tw);
    [[-34, -60, 5, 0], [30, -56, 6, 0], [48, -70, 14, 1], [-52, -76, 16, 1], [22, -84, 18, 1], [-8, -88, 13, 1]].forEach(([x, z, f, gl]) => { const q = Wd.building({ w: 14, d: 12, floors: f, glass: !!gl, night, shop: false }); q.position.set(x, 0, z - 24); scene.add(q); });
  }
  if (plane) { const p = airliner({ night }); p.position.set(3.4, 0, -27); p.rotation.y = -1.3; scene.add(p); out.plane = p; }
  return out;
}

// ---------- flush board ----------
export function board() {
  const g = new THREE.Group(); const c = document.createElement('canvas'); c.width = 1024; c.height = 1100; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let last = null;
  const draw = (s, squash = 1) => { const key = s + squash; if (key === last) return; last = key; x.fillStyle = '#0b5c50'; x.fillRect(0, 0, 1024, 1100); rr(x, 18, 18, 988, 1064, 30, '#12a38f', '#ffd35c', 14); for (let i = 0; i < 22; i++) for (const y of [36, 1064]) { x.fillStyle = '#fff6c8'; x.beginPath(); x.arc(40 + i * 45, y, 9, 0, 7); x.fill(); }
    txt(x, 'LITRES', 512, 140, 150); txt(x, 'PER FLUSH', 512, 280, 130); rr(x, 110, 380, 804, 620, 40, '#14181c', '#f4f1ea', 14);
    x.save(); x.translate(512, 690); x.scale(1, squash);
    if (s === 'glass') { x.fillStyle = '#4fc3ff'; x.beginPath(); x.moveTo(-262, -80); x.lineTo(-68, -80); x.lineTo(-92, 200); x.lineTo(-238, 200); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 16; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-280, -200); x.lineTo(-240, 208); x.lineTo(-90, 208); x.lineTo(-50, -200); x.stroke(); txt(x, '1', 150, -80, 330, '#8dff6a'); txt(x, 'GLASS', 160, 160, 120, '#8dff6a'); }
    else txt(x, s, 0, 26, 520, s === '10' ? '#ff5a4a' : '#ffd35c');
    x.restore(); x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(110, 686, 804, 8); t.needsUpdate = true; };
  draw('10'); g.add(box(3.9, 4.2, .25, '#33393e', 0, 3.6, -.15)); g.add(mesh(new THREE.PlaneGeometry(3.7, 3.97), new THREE.MeshStandardMaterial({ map: t, roughness: .5, emissive: '#fff', emissiveMap: t, emissiveIntensity: .3 }), 0, 3.6, 0)); for (const s of [-1.4, 1.4]) g.add(cyl(.12, 1.7, '#33393e', s, .8, -.15));
  // flips: [[time, value], ...] : the digit squashes closed then opens on the new value
  g.userData.show = (tt, flips) => { let v = flips[0][1], q = 1; for (let i = 1; i < flips.length; i++) { const [at, val] = flips[i]; const u = (tt - at + .1) / .2; if (u >= .5) v = val; if (u > 0 && u < 1) q = Math.max(.05, Math.abs(1 - 2 * u)); } draw(v, +q.toFixed(2)); };
  return g;
}

// ---------- cutaway plane: r = 2.6, toilet at x = 0, tank behind it (x = -4.2). Camera on +z ----------
export function cutaway(stage) {
  const { scene } = stage; const g = new THREE.Group(); scene.add(g); const R = 2.6; const pts = []; for (let i = 0; i <= 60; i++) { const x = -11 + 24 * i / 60; let r = R; if (x < -3.5) r = R - 2.3 * Math.pow((-3.5 - x) / 7.5, 1.4); if (x > 8) r = R * Math.pow(Math.max(.0001, 1 - ((x - 8) / 5) ** 2), .55); pts.push(new THREE.Vector2(r, x)); }
  const shell = (k, mat) => { const L = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p.x * k, p.y)), 60, 1.12, Math.PI * 2 - 2.1); L.rotateZ(-Math.PI / 2); const m = mesh(L, mat); m.castShadow = false; g.add(m); };
  shell(1, new THREE.MeshPhysicalMaterial({ color: '#f7f7f4', roughness: .35, clearcoat: .6, side: THREE.DoubleSide }));
  shell(.965, M('#cfe0ea', { side: THREE.DoubleSide, emissive: '#cfe0ea', emissiveIntensity: .12 }));
  // cut edges
  for (const a of [1.12, Math.PI * 2 - .98]) { const c = pts.filter(p => p.x > .3).map(p => V(p.y, -p.x * .985 * Math.sin(a), p.x * .985 * Math.cos(a))); const e = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 90, .085, 8), M(TEAL)); e.castShadow = false; g.add(e); }
  g.add(box(11.5, .14, 4.2, '#6b7680', 3.4, -1.0, -.1)); // floor
  for (let x = 2; x < 9; x += 1.5) { const w = mesh(new THREE.CircleGeometry(.24, 24), new THREE.MeshBasicMaterial({ color: '#7cc4ff' }), x, .55, -2.33); w.scale.y = 1.35; g.add(w); }
  g.add(box(.12, 3.0, 3.2, '#e9e4d6', 1.35, .5, -.6)); g.add(box(.12, 3.2, 3.2, '#8a949c', -1.75, .3, -.5));
  const t = toilet('plane'); t.position.set(-.25, -.93, -.1); t.scale.setScalar(1.3); g.add(t);
  const tank = new THREE.Group(); const tb = mesh(new THREE.CapsuleGeometry(.85, 1.1, 10, 30), M('#ff8a1e', { roughness: .3 })); tb.rotation.z = Math.PI / 2; tank.add(tb);
  const lab = decal(canvasTex(512, 200, c => { rr(c, 6, 6, 500, 188, 24, '#fff', '#1c1612', 12); txt(c, 'TANK', 256, 106, 140, '#1c1612'); }), 1.5, .59, { lit: .9 }); lab.position.set(0, 0, .92); tank.add(lab); tank.position.set(-4.0, -.35, .2); g.add(tank);
  const pipe = tube([[-.25, -.6, -.1], [-.25, -1.35, .25], [-.7, -1.6, .8], [-2.0, -1.6, .9], [-2.7, -1.2, .7], [-3.2, -.6, .4]], .15, '#c3ccd4', { transparent: true, opacity: .45, depthWrite: false }); pipe.castShadow = false; pipe.userData.billboard = true; g.add(pipe);
  const vent = tube([[-4.4, .3, .2], [-5.0, 1.0, .5], [-6.0, 1.5, .9], [-6.6, 1.9, 1.5]], .1, '#c3ccd4'); g.add(vent);
  const path = new THREE.CatmullRomCurve3([[.6, 1.0, .5], [0, .5, .3], [-.25, -.05, .1], [-.25, -1.3, .25], [-.7, -1.6, .8], [-2.0, -1.6, .9], [-2.7, -1.2, .7], [-3.2, -.6, .4]].map(p => V(...p)), false, 'catmullrom', .2);
  const seat = x => { const s = new THREE.Group(); s.add(box(.7, .16, .8, '#2b6cb0', 0, .45, 0)); s.add(box(.16, 1.1, .8, '#2b6cb0', -.36, .95, 0)); s.add(box(.1, .4, .6, '#444', 0, .2, 0)); s.position.set(x, -.93, .1); g.add(s); return s; };[2.4, 4, 5.6].forEach(seat);
  return { g, tank, pipe, path, toilet: t };
}

// ---------- service truck ----------
export function truck() {
  const g = new THREE.Group(); g.add(box(6.4, .35, 2, '#2b2f33', 0, .8, 0)); g.add(box(1.8, 1.9, 2.1, '#ffb703', 2.5, 1.85, 0, { roughness: .3 })); g.add(box(.08, .8, 1.8, '#1c2b3a', 3.42, 2.2, 0, { roughness: .1 })); for (const s of [1, -1]) g.add(box(1, .75, .06, '#1c2b3a', 2.65, 2.2, s * 1.05, { roughness: .1 }));
  const t = mesh(new THREE.CapsuleGeometry(1.02, 2.4, 10, 32), M(TEAL, { roughness: .25 }), -.85, 1.95, 0); t.rotation.z = Math.PI / 2; g.add(t);
  for (const s of [1, -1]) { const l = decal(canvasTex(1024, 300, c => { rr(c, 8, 8, 1008, 284, 40, '#fff', '#1c1612', 14); txt(c, 'TOILET TRUCK', 512, 156, 124, '#1c1612', 930); }), 3.1, .9, { lit: .9 }); l.position.set(-.85, 1.95, s * 1.07); if (s < 0) l.rotation.y = Math.PI; g.add(l); }
  for (const x of [2.3, -1, -2.3]) for (const s of [1, -1]) { const w = cyl(.5, .35, '#17181a', x, .5, s * .95); w.rotation.x = Math.PI / 2; g.add(w); const r = cyl(.25, .37, '#cfd4d8', x, .5, s * .95); r.rotation.x = Math.PI / 2; g.add(r); } return g;
}
export function umbrella() { const g = new THREE.Group(); for (let i = 0; i < 8; i++) { const m = mesh(new THREE.SphereGeometry(.95, 8, 10, i * Math.PI / 4, Math.PI / 4, 0, Math.PI * .42), M(i % 2 ? '#f4f1ea' : '#e63946', { side: THREE.DoubleSide })); m.scale.y = .7; g.add(m); } g.add(cyl(.025, 1.5, '#333', 0, -.1, 0)); return g; }

// ---------- generic shot runner ----------
export function run(stage, dur, keys, fn, { shake = null } = {}) {
  const cam = Wd.camPath(keys);
  return { stage, duration: dur, update(t) { const look = cam(stage.camera, t); if (fn) fn(t, look); if (shake) { const s = shake(t); if (s) { stage.camera.position.x += Math.sin(t * 91) * s; stage.camera.position.y += Math.sin(t * 77 + 1) * s; } } Wd.followShadow(stage, look); (stage.actors || []).forEach(a => { if (a.noFace) return; const w = V(0, 0, 0); a.card.getWorldPosition(w); const p = stage.camera.position; a.card.rotation.y = Math.atan2(p.x - w.x, p.z - w.z) - (a.parentRy || 0); if (a.tilt) a.card.rotation.z = a.tilt; }); } };
}
