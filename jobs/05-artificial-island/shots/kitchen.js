// Set + props for job 04: kitchen, stove, pressure cooker (whole or cut open), pot, thermometer, pressure dial, drop and dal characters.
// Counter top y = 1.1 (z -1.2..0.8), people stand in front at z = 1.4, camera on +z.
export * from './village.js';
import { THREE, Wd, M, mesh, box, cyl, canvasTex, rr, txt, decal, tube, puffs, dots, h1, clamp01, V } from './village.js';
const INK = '#1c1612';
export const TOP = 1.1;
export const BASE = 1.42; // counter top, pan base on the burner
export function kitchen(stage, { wall = '#ffd9a0', shelf = true } = {}) {
  const { scene } = stage; const ns = m => { m.castShadow = false; return m; };
  const wt = canvasTex(1024, 1024, (g, W, H) => { g.fillStyle = wall; g.fillRect(0, 0, W, H); }); const tl = canvasTex(512, 512, (g, W, H) => { g.fillStyle = '#e9f3f0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { rr(g, i * 128 + 5, j * 128 + 5, 118, 118, 8, (i + j) % 2 ? '#7cc4b8' : '#f6fbf9'); } }); tl.wrapS = tl.wrapT = THREE.RepeatWrapping; tl.repeat.set(9, 1);
  scene.add(ns(mesh(new THREE.BoxGeometry(30, 14, .2), new THREE.MeshStandardMaterial({ map: wt, roughness: 1, emissive: wall, emissiveIntensity: .18 }), 0, 7, -1.4)));
  scene.add(ns(mesh(new THREE.BoxGeometry(18, 2, .06), new THREE.MeshStandardMaterial({ map: tl, roughness: .4, emissive: '#fff', emissiveMap: tl, emissiveIntensity: .12 }), 0, 2.1, -1.27)));
  scene.add(ns(box(30, .1, 30, '#b9785a', 0, -.05, 6, { roughness: .9 })));
  scene.add(box(18, .1, 2.1, '#4b5157', 0, TOP - .05, -.2, { roughness: .35 })); scene.add(box(18, 1, 1.9, '#d98b4a', 0, .5, -.25, { roughness: .8 }));
  for (let x = -8; x <= 8; x += 1.6) { scene.add(box(1.46, .82, .04, '#e9a263', x, .5, .72)); scene.add(box(.3, .05, .06, '#5c4030', x, .82, .76)); }
  if (shelf) { scene.add(box(9, .1, .6, '#8a5a34', 0, 4.3, -1)); const C = ['#e63946', '#2a9d8f', '#ffbe0b', '#457b9d', '#f4a261']; for (let i = 0; i < 13; i++) { const h = .45 + h1(i) * .3, x = -4 + i * .66; scene.add(cyl(.22, h, C[i % 5], x, 4.35 + h / 2, -1)); scene.add(cyl(.235, .09, '#f4f1ea', x, 4.39 + h, -1)); } }
}
export function stove(scene, x = 0, big = 1) { // returns set(k): flame size
  scene.add(box(1.7 * big, .16, 1.3, '#d8dde1', x, TOP + .08, 0, { metalness: .3, roughness: .35 })); const kn = cyl(.09, .08, '#c8202a', x + .5, TOP + .08, .69); kn.rotation.x = Math.PI / 2; scene.add(kn); scene.add(cyl(.3, .08, '#24282c', x, TOP + .2, 0));
  for (let i = 0; i < 4; i++) { const b = box(1.0, .04, .05, '#24282c', x, BASE - .03, 0); b.rotation.y = i * Math.PI / 4; scene.add(b); }
  const F = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; for (const [c, r, h] of [['#2f8bff', .06, .2], ['#ffb347', .035, .13]]) { const m = mesh(new THREE.ConeGeometry(r, h, 10), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9 }), x + Math.cos(a) * .36, 0, Math.sin(a) * .36 + (c === '#ffb347' ? .03 : 0)); m.castShadow = false; m.userData.billboard = true; m.userData.h = h; scene.add(m); F.push(m); } }
  return (t, k = 1) => F.forEach((m, i) => { const s = k * (.85 + .3 * h1(i + Math.floor(t * 12))); m.scale.set(1 + k * .25, s, 1 + k * .25); m.position.y = TOP + .22 + m.userData.h * s / 2; });
}
const steel = o => new THREE.MeshStandardMaterial({ color: '#cfd6dc', metalness: .38, roughness: .28, side: THREE.DoubleSide, emissive: '#7c8790', emissiveIntensity: .14, ...o });
const faces = {};
export const faceTex = f => faces[f] ||= canvasTex(512, 300, g => { g.strokeStyle = g.fillStyle = INK; g.lineWidth = 16; g.lineCap = 'round'; const E = (x, r, pr) => { g.beginPath(); g.arc(x, 110, r, 0, 7); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.beginPath(); g.arc(x, 114, pr, 0, 7); g.fillStyle = INK; g.fill(); };
  if (f === 'calm') { for (const x of [140, 372]) { g.beginPath(); g.arc(x, 120, 34, Math.PI + .2, -.2); g.stroke(); } g.beginPath(); g.arc(256, 160, 54, .3, Math.PI - .3); g.stroke(); }
  if (f === 'worry') { E(140, 52, 16); E(372, 52, 16); g.beginPath(); g.moveTo(186, 250); for (let i = 1; i <= 6; i++) g.lineTo(186 + i * 23, i % 2 ? 222 : 252); g.stroke(); }
  if (f === 'shout') { E(140, 54, 12); E(372, 54, 12); g.beginPath(); g.ellipse(256, 226, 52, 60, 0, 0, 7); g.fillStyle = '#7a1018'; g.fill(); g.stroke(); }
  if (f === 'relief') { for (const x of [140, 372]) { g.beginPath(); g.arc(x, 90, 34, .2, Math.PI - .2); g.stroke(); } g.beginPath(); g.arc(256, 226, 28, 0, 7); g.fillStyle = '#7a1018'; g.fill(); g.stroke(); } });
const R = .62, H = .82;
const lathe = (pts, cut) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 56, cut ? Math.PI / 2 : 0, cut ? Math.PI : Math.PI * 2);
export function cooker({ cut = false, face = null } = {}) { // base at y = 0; userData: lid, weight, mood(f), body
  const g = new THREE.Group(), lid = new THREE.Group(), mt = steel(); const bp = [[.001, .02], [R * .9, .02], [R, .1], [R, H], [R * 1.05, H + .02]], lp = [[R * 1.08, -.06], [R * 1.08, .04], [R * .96, .12], [R * .55, .22], [.05, .25]];
  g.add(mesh(lathe(bp, cut), mt)); lid.position.y = H + .03; g.add(lid); lid.add(mesh(lathe(lp, cut), mt));
  if (cut) for (const s of [-1, 1]) { g.add(tube(bp.map(([x, y]) => [x * s, y, 0]), .032, '#f07f2e', { metalness: 0, roughness: .6 })); lid.add(tube(lp.map(([x, y]) => [x * s, y, 0]), .032, '#f07f2e', { metalness: 0, roughness: .6 })); }
  const hb = box(1.0, .13, .2, '#20242a', R + .5, H - .16, 0); g.add(hb); const hl = box(1.0, .12, .2, '#2b3037', R + .52, .0, 0); lid.add(hl); g.add(box(.26, .12, .3, '#20242a', -R - .12, H - .16, 0));
  lid.add(cyl(.055, .2, '#8d979f', 0, .33, 0, { metalness: .5 })); const w = new THREE.Group(); w.position.y = .4; w.add(cyl(.14, .24, '#5b6570', 0, .12, 0, { metalness: .5, roughness: .3 })); w.add(cyl(.17, .05, '#c8202a', 0, .02, 0)); w.add(cyl(.07, .1, '#c8202a', 0, .29, 0)); lid.add(w);
  if (face) { const d = decal(faceTex(face), .92, .54, { lit: 1 }); d.position.set(0, .42, R + .03); g.add(d); g.userData.mood = f => { if (d.material.map !== faceTex(f)) d.material.map = faceTex(f); }; }
  Object.assign(g.userData, { lid, weight: w, mat: mt }); return g;
}
export function liquid(r, h, c = '#4aaeea') { const g = new THREE.Group(); const m = M(c, { roughness: .2, emissive: c, emissiveIntensity: .25, side: THREE.DoubleSide }); g.add(mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, false, Math.PI / 2, Math.PI), m, 0, h / 2, 0)); const p = mesh(new THREE.PlaneGeometry(r * 2, h), m, 0, h / 2, -.005); p.castShadow = false; g.add(p); return g; }
export function pot(cut = false) { const g = new THREE.Group(); const mt = steel({ color: '#d9a066', emissive: '#8a5520' }); const p = [[.001, .02], [.6, .02], [.68, .12], [.72, .72], [.8, .76]]; g.add(mesh(lathe(p, cut), mt)); if (cut) for (const s of [-1, 1]) g.add(tube(p.map(([x, y]) => [x * s, y, 0]), .032, '#f07f2e', { metalness: 0 })); for (const s of [-1, 1]) g.add(box(.24, .07, .3, '#8a5520', s * .88, .7, 0)); return g; }
// round character pictures: 'drop' (water) and 'dal' (lentil); moods happy, worry, run, tired
export function buddy(kind, mood, size = .4, flag = false) {
  const t = canvasTex(320, 340, g => { g.lineWidth = 13; g.strokeStyle = INK; g.lineJoin = g.lineCap = 'round';
    if (flag) { g.beginPath(); g.moveTo(268, 236); g.lineTo(268, 14); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(262, 18); g.lineTo(170, 34); g.lineTo(180, 60); g.lineTo(170, 92); g.lineTo(262, 84); g.closePath(); g.fill(); g.lineWidth = 9; g.stroke(); g.lineWidth = 13; }
    for (const [a, b] of mood === 'run' ? [[-60, 326], [66, 306]] : [[-32, 330], [32, 330]]) { g.beginPath(); g.moveTo(150 + a * .45, 270); g.lineTo(150 + a, b); g.stroke(); }
    g.beginPath(); if (kind === 'drop') { g.moveTo(150, 34); g.bezierCurveTo(170, 100, 250, 140, 250, 200); g.bezierCurveTo(250, 312, 50, 312, 50, 200); g.bezierCurveTo(50, 140, 130, 100, 150, 34); } else g.ellipse(150, 196, 104, 86, 0, 0, 7); g.closePath(); g.fillStyle = kind === 'drop' ? '#58b9f5' : '#ffc42e'; g.fill(); g.stroke();
    const Y = 190; if (mood === 'tired') { for (const x of [112, 188]) { g.beginPath(); g.moveTo(x - 14, Y - 14); g.lineTo(x + 14, Y + 12); g.moveTo(x + 14, Y - 14); g.lineTo(x - 14, Y + 12); g.lineWidth = 9; g.stroke(); } } else for (const x of [112, 188]) { g.lineWidth = 7; g.beginPath(); g.arc(x, Y, 22, 0, 7); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.beginPath(); g.arc(x + (mood === 'run' ? 8 : 0), Y - (mood === 'worry' ? 8 : 0), 9, 0, 7); g.fillStyle = INK; g.fill(); }
    g.lineWidth = 9; g.beginPath(); if (mood === 'happy') g.arc(150, 222, 24, .2, Math.PI - .2); else if (mood === 'tired') { g.moveTo(130, 240); g.quadraticCurveTo(150, 222, 170, 240); } else { g.ellipse(150, 240, 14, 17, 0, 0, 7); g.fillStyle = '#7a1018'; g.fill(); } g.stroke(); });
  const d = decal(t, size, size * 340 / 320, { lit: 1 }); return d;
}
export function thermo(hh = 2.4) { // 0..130 C; set(temp)
  const g = new THREE.Group(), w = .95; const Y = c => -hh * .34 + hh * .78 * c / 130; const px = c => (.5 - Y(c) / hh) * 1200;
  g.add(decal(canvasTex(475, 1200, (c, W, HH) => { rr(c, 12, 12, W - 24, HH - 24, 90, '#fffaf0', INK, 18); rr(c, 92, 60, 74, px(0) - 40, 37, '#e6ebee', INK, 12); c.beginPath(); c.arc(129, px(0) + 60, 74, 0, 7); c.fillStyle = '#e02424'; c.fill(); c.lineWidth = 12; c.stroke(); for (let t = 0; t <= 120; t += 20) { c.fillStyle = INK; c.fillRect(180, px(t) - 4, 46, 8); txt(c, t + '°', 330, px(t), t >= 100 ? 96 : 66, t >= 120 ? '#d41515' : INK); } }), w, hh, { lit: 1 }));
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(.1, 1), new THREE.MeshBasicMaterial({ color: '#e02424' })); bar.userData.billboard = true; bar.position.set((129 / 475 - .5) * w, 0, .02); g.add(bar);
  g.userData.set = c => { const b = -hh * .4, h = Y(c) - b; bar.scale.y = h; bar.position.y = b + h / 2; }; g.userData.set(20); return g;
}
export function dial(s = 1.3) { const g = new THREE.Group(); g.add(decal(canvasTex(600, 600, c => { c.beginPath(); c.arc(300, 300, 280, 0, 7); c.fillStyle = '#fffaf0'; c.fill(); c.lineWidth = 24; c.strokeStyle = INK; c.stroke(); const a = k => Math.PI * (.8 + 1.4 * k); for (const [p, q, col] of [[0, .45, '#38a84f'], [.45, .72, '#ffbe0b'], [.72, 1, '#e02424']]) { c.beginPath(); c.arc(300, 300, 205, a(p), a(q)); c.lineWidth = 58; c.strokeStyle = col; c.stroke(); } txt(c, 'PRESSURE', 300, 430, 60, INK); }), s, s, { lit: 1 })); const n = new THREE.Group(); const p = new THREE.Mesh(new THREE.PlaneGeometry(s * .36, s * .035), new THREE.MeshBasicMaterial({ color: INK })); p.position.x = s * .15; p.userData.billboard = true; n.add(p); n.position.z = .03; g.add(n); g.userData.set = k => { n.rotation.z = -Math.PI * (.8 + 1.4 * k); }; g.userData.set(0); return g; }
// steam jet from (x,y,z) upward; k = strength
export function jet(scene, n = 34, size = .5) { const p = puffs(scene, n, '#ffffff', size); return (t, k, [x, y, z], up = 2.4, spread = .5) => p.forEach((s, i) => { const u = (h1(i) + t * 1.5) % 1; s.position.set(x + (h1(i + 50) - .5) * spread * 2 * u, y + u * up, z + (h1(i + 90) - .5) * .4 * u); s.scale.setScalar(size * (.35 + u * 1.7)); s.material.opacity = k * (1 - u) * .95; }); }
export function bubble(text, w, h, { bg = '#ffffff', fg = INK, px = 150 } = {}) { return decal(canvasTex(1024, Math.round(1024 * h / w), (c, W, HH) => { rr(c, 14, 14, W - 28, HH - 28, 90, bg, INK, 20); const L = text.split('\n'); L.forEach((s, i) => txt(c, s, W / 2, HH * (i + .5) / L.length + 6, px, fg, W - 110)); }), w, h, { lit: 1 }); }
export const cross = (s = 1.6) => decal(canvasTex(400, 400, c => { c.lineCap = 'round'; for (const [w, k] of [[92, '#ffffff'], [62, '#e01b1b']]) { c.lineWidth = w; c.strokeStyle = k; c.beginPath(); c.moveTo(70, 70); c.lineTo(330, 330); c.moveTo(330, 70); c.lineTo(70, 330); c.stroke(); } }), s, s, { lit: 1 });
