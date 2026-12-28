// The dance: 40 beats at 120 BPM (20 s), a loop. Key poses on the beat -> springs (overshoot) -> two-bone IK + ear/tail/scarf physics.
import * as THREE from 'three';
import { J, NAMES } from './tiger.js';
export const BEAT = .5, BEATS = 40, DUR = 20;
const V = (x, y, z) => new THREE.Vector3(x, y, z), RV = n => V(...J[n][1]);

const BASE = { hip: [0, -.03, 0], hipR: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], hl: [-.42, .82, .12], hr: [.42, .82, .12], fl: [-.19, .10, 0], fr: [.19, .10, 0], yaw: [0], face: [1, 0, .25] };   // face: eye, wink, mouth
const mir = p => { const q = {}, f = v => [-v[0], v[1], v[2]], a = v => [v[0], -v[1], -v[2]]; for (const k in p) q[{ hl: 'hr', hr: 'hl', fl: 'fr', fr: 'fl' }[k] || k] = k === 'yaw' ? [-p[k][0]] : k === 'face' ? p[k] : ['hipR', 'chest', 'head'].includes(k) ? a(p[k]) : f(p[k]); return q; };
const K = []; const add = (b, p, side = 1) => K.push([b, { ...BASE, ...(side < 0 ? mir(p) : p) }]);
// 1. teenmaar step: knee up, opposite paw to the sky
const TM = { hip: [-.06, -.02, 0], hipR: [0, -.18, .13], chest: [.05, .30, -.16], head: [-.05, -.10, .16], hl: [-.60, 1.50, .24], hr: [.38, .78, .16], fr: [.22, .33, .20], face: [1, 0, .75] };
const TD = { hip: [.03, -.11, 0], hipR: [.1, 0, -.04], chest: [.12, .05, .04], head: [.14, 0, -.05], hl: [-.50, 1.16, .26], hr: [.50, 1.08, .26], face: [1, 0, .4] };
const teen = (a, b, s = 1) => { for (let i = a; i < b; i++) { add(i, TM, s); add(i + .5, TD, s); s = -s; } };
teen(0, 8);
// 2. tiger claws, low
const CL = { hip: [.09, -.17, .02], hipR: [.18, .15, -.08], chest: [.12, -.28, -.12], head: [-.22, .18, .16], hr: [.56, 1.34, .34], hl: [-.36, .92, .40], fl: [-.30, .10, -.02], fr: [.30, .10, .06], face: [1, 0, .5] };
[8, 9, 10].forEach((b, i) => add(b, CL, i % 2 ? -1 : 1)); add(10.5, { ...CL, face: [1, 0, .9] }, -1);
add(11, { ...CL, hip: [0, -.19, .05], hipR: [.22, 0, 0], chest: [.10, 0, 0], head: [-.30, 0, 0], hl: [-.58, 1.30, .32], hr: [.58, 1.30, .32], face: [1, 0, 1.15] });
// 3. swing
const SW = { hip: [-.09, -.07, 0], hipR: [0, .12, .13], chest: [.04, -.16, -.10], head: [0, .12, -.12], hr: [.66, .92, -.02], hl: [.06, .86, .40], fl: [-.23, .10, 0], fr: [.23, .10, 0], face: [0, 0, .7] };
for (let i = 0; i < 8; i++) add(12 + i * .5, { ...SW, face: i > 3 ? [1, 0, .9] : SW.face }, i % 2 ? -1 : 1);
// 4. wind up, spin jump, land, point
add(16, { hip: [0, -.18, 0], hipR: [.12, .3, 0], chest: [.10, .35, 0], head: [.1, -.3, 0], hl: [-.28, .95, .36], hr: [.46, .85, -.05], yaw: [.35], face: [1, 0, .2] });
add(17, { hip: [0, .28, 0], head: [-.1, 0, 0], hl: [-.30, 1.12, .34], hr: [.30, 1.12, .34], fl: [-.16, .34, -.10], fr: [.16, .40, .06], yaw: [-6.2832], face: [1, 0, 1] });
add(18, { hip: [0, -.20, 0], hipR: [.2, 0, 0], chest: [.12, 0, 0], head: [.05, 0, 0], hl: [-.68, .98, .12], hr: [.68, .98, .12], fl: [-.29, .10, 0], fr: [.29, .10, 0], yaw: [-6.2832], face: [0, 0, .6] });
const PT = { hip: [.07, -.07, 0], hipR: [0, 0, -.12], chest: [-.05, -.2, .12], head: [-.08, .1, -.18], hr: [.64, 1.50, .24], hl: [-.36, .78, .16], fl: [-.27, .10, .06], fr: [.21, .10, 0], yaw: [-6.2832], face: [1, 0, 1] };
add(19, PT); add(19.5, { ...PT, hip: [.07, -.11, 0], head: [.06, .1, -.10] });
// 5. close-up: flower face, shimmy, wink
const FL = { hip: [.04, -.05, 0], hipR: [0, 0, -.06], chest: [0, .12, .08], head: [0, -.06, -.24], hl: [-.29, 1.17, .33], hr: [.29, 1.17, .33], yaw: [-6.2832], face: [1, 0, .15] };
add(20, FL); add(20.5, { ...FL, hip: [0, -.09, 0], head: [.08, 0, 0] }); add(21, FL, 1); K[K.length - 1][1] = { ...K[K.length - 1][1], ...mir({ hip: FL.hip, hipR: FL.hipR, chest: FL.chest, head: FL.head }) };
add(21.5, { ...FL, hip: [0, -.09, 0], head: [.08, 0, 0] });
add(22, { ...FL, head: [-.04, .1, -.28], hr: [.42, 1.22, .34], hl: [-.33, .80, .14], face: [1, 1, .8] }); add(22.75, { ...FL, head: [0, .1, -.24], hr: [.44, 1.20, .36], hl: [-.33, .80, .14], face: [1, 1, .8] });
add(23.25, { ...FL, hip: [0, -.12, 0], head: [.1, 0, 0], face: [0, 0, .5] });
// 6. travelling step-touch, both arms waving
const wave = (b, x, k, open) => { const dx = x; add(b, { hip: [dx + k * .05, -.03, 0], hipR: [0, 0, -k * .10], chest: [-.04, -k * .1, -k * .17], head: [0, k * .05, -k * .12], hl: [-.58 + k * .06, 1.44 + k * .08, .22], hr: [.58 + k * .06, 1.44 - k * .08, .22], fl: [dx - .2 + (k > 0 ? .06 : 0), k > 0 ? .16 : .10, k > 0 ? .05 : 0], fr: [dx + .2 - (k < 0 ? .06 : 0), k < 0 ? .16 : .10, k < 0 ? .05 : 0], yaw: [0], face: open ? [1, 0, 1] : [0, 0, .8] });
  add(b + .5, { hip: [dx, -.12, 0], hipR: [.06, 0, 0], chest: [.08, 0, 0], head: [.08, 0, 0], hl: [-.50, 1.18, .28], hr: [.50, 1.18, .28], fl: [dx - .2, .10, 0], fr: [dx + .2, .10, 0], yaw: [0], face: open ? [1, 0, .5] : [0, 0, .4] }); };
[.12, .26, .10, -.08, -.26, -.12, 0, 0].forEach((x, i) => wave(24 + i, x, i < 2 ? 1 : i < 5 ? -1 : i === 5 ? 1 : i % 2 ? 1 : -1, i % 4 < 2));
// 7. paddy-roll: paws roll while rising from a squat, hips shaking
for (let i = 0; i < 6; i++) { const k = i % 2 ? -1 : 1, u = i / 6; add(32 + i * .5, { hip: [k * .08, -.22 + .15 * u, 0], hipR: [.12 - .1 * u, 0, -k * .15], chest: [.16 - .16 * u, 0, k * .10], head: [-.12, 0, -k * .10], hl: [-.10, 1.0, .40], hr: [.10, 1.0, .40], fl: [-.27, .10, 0], fr: [.27, .10, 0], face: [1, 0, .3 + .1 * i] }); }
// 8. big star jump on 36, then back to the first step
add(35, { hip: [0, -.24, 0], hipR: [.28, 0, 0], chest: [.18, 0, 0], head: [-.1, 0, 0], hl: [-.42, .70, -.05], hr: [.42, .70, -.05], fl: [-.22, .10, 0], fr: [.22, .10, 0], face: [0, 0, .2] });
add(36, { hip: [0, .33, 0], hipR: [-.08, 0, 0], chest: [-.10, 0, 0], head: [-.15, 0, 0], hl: [-.64, 1.50, .16], hr: [.64, 1.50, .16], fl: [-.37, .46, -.04], fr: [.37, .46, -.04], face: [0, 0, 1.15] });
add(37, { hip: [0, -.20, 0], hipR: [.2, 0, 0], chest: [.1, 0, 0], head: [.08, 0, 0], hl: [-.58, 1.10, .2], hr: [.58, 1.10, .2], fl: [-.24, .10, 0], fr: [.24, .10, 0], face: [1, 0, .8] });
teen(38, 40);
K.sort((a, b) => a[0] - b[0]);
for (const [b, p] of K) if (b < 16) p.yaw = [p.yaw[0]]; else if (b >= 24) p.yaw = [p.yaw[0] - 6.2832]; // one full turn per loop

// ---------- animation tables at 120 Hz ----------
const HZ = 120, N = DUR * HZ, OM = { hip: 19, hipR: 17, chest: 17, head: 14, hl: 19, hr: 19, yaw: 9.5, face: 40 }, ZE = { hip: .62, hipR: .6, chest: .62, head: .55, hl: .66, hr: .66, yaw: .92, face: 1 };
const keyAt = t => { const b = t / BEAT, c = Math.floor(b / BEATS), l = b - c * BEATS; let i = K.length - 1; while (i >= 0 && K[i][0] > l) i--; return i < 0 ? [K[K.length - 1], c - 1] : [K[i], c]; };
export function makeDance(T) {
  const ch = ['hip', 'hipR', 'chest', 'head', 'hl', 'hr', 'yaw', 'face'], tab = {}, st = {};
  for (const c of ch) { tab[c] = []; st[c] = K[0][1][c].map(x => [x, 0]); }
  for (let f = -N; f <= N; f++) { const t = f / HZ;
    for (const c of ch) { const lead = c === 'face' ? .06 : c === 'yaw' ? .30 : c === 'head' ? .19 : .20, [kk, cyc] = keyAt(t + lead), om = OM[c], ze = ZE[c];
      st[c].forEach((s, i) => { const tg = kk[1][c][i] + (c === 'yaw' ? -6.2832 * cyc : 0); for (let q = 0; q < 2; q++) { const h = .5 / HZ; s[1] += (om * om * (tg - s[0]) - 2 * ze * om * s[1]) * h; s[0] += s[1] * h; } });
      if (f >= 0) tab[c].push(st[c].map(s => s[0])); } }
  // feet: eased steps with a lift arc
  for (const c of ['fl', 'fr']) { tab[c] = []; for (let f = 0; f <= N; f++) { const t = f / HZ, [k1, cy] = keyAt(t + .20), i = K.indexOf(k1), k0 = K[(i + K.length - 1) % K.length], u = Math.min(1, (t + .20 - (k1[0] + cy * BEATS) * BEAT) / .20), s = u * u * (3 - 2 * u), a = k0[1][c], b = k1[1][c];
    const mv = Math.hypot(a[0] - b[0], a[2] - b[2]); tab[c].push([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s + Math.sin(Math.PI * u) * Math.min(.07, mv * .6), a[2] + (b[2] - a[2]) * s]); } }
  const get = (c, t) => { const f = ((t % DUR + DUR) % DUR) * HZ, i = Math.floor(f), u = f - i, a = tab[c][i], b = tab[c][Math.min(N, i + 1)]; return a.map((x, j) => x + (b[j] - x) * u); };

  const { bones, root, flaps } = T, E = new THREE.Euler(), Q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), M = new THREE.Matrix4();
  const wq = n => bones[n].getWorldQuaternion(new THREE.Quaternion()), wp = n => bones[n].getWorldPosition(V());
  function limb(a, b, c, target, pole, st = 1) { // solve two bones in root space (root matrix removed)
    const A = wp(a), r1 = RV(b).sub(RV(a)), r2 = RV(c).sub(RV(b)), d = target.clone().sub(A), f = Math.min(st, Math.max(1, d.length() / (r1.length() + r2.length()))), l1 = r1.length() * f, l2 = r2.length() * f; bones[b].position.copy(r1).multiplyScalar(f); bones[c].position.copy(r2).multiplyScalar(f); let L = Math.min(d.length(), (l1 + l2) * .998); d.normalize();
    const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), B = A.clone().addScaledVector(d, x).addScaledVector(p, h), C = A.clone().addScaledVector(d, L);
    const set = (n, from, to, parent) => { const pq = wq(parent), rest = RV(to === 'b' ? b : c).sub(RV(n)).normalize(), want = (to === 'b' ? B.clone().sub(A) : C.clone().sub(B)).normalize().applyQuaternion(pq.invert()); bones[n].quaternion.setFromUnitVectors(rest, want); bones[n].updateWorldMatrix(false, true); };
    set(a, A, 'b', J[a][0]); set(b, B, 'c', a);
  }
  function pose(t) {
    const g = c => get(c, t), hip = g('hip'), hr = g('hipR'), c = g('chest'), h = g('head'), fl = g('fl'), fr = g('fr');
    root.rotation.set(0, 0, 0); root.position.set(0, 0, 0); root.updateMatrixWorld(true);
    const tl = (t % DUR + DUR) % DUR, arc = [[8.61, .30, .09], [18.08, .33, .12]].reduce((a, [c, w, h]) => a + h * Math.max(0, 1 - ((tl - c) / w) ** 2), 0);   // jumps rise and fall instead of hovering
    // rolling paws
    const b = ((t / BEAT) % BEATS + BEATS) % BEATS, roll = THREE.MathUtils.smoothstep(b, 31.8, 32.2) * (1 - THREE.MathUtils.smoothstep(b, 34.5, 34.8)); const HL = g('hl'), HR = g('hr');
    if (roll > 0) { const a = b * Math.PI * 2; HL[1] += roll * .13 * Math.sin(a); HL[2] += roll * .10 * Math.cos(a); HR[1] -= roll * .13 * Math.sin(a); HR[2] -= roll * .10 * Math.cos(a); }
    // shimmy in the close-up
    const sh = THREE.MathUtils.smoothstep(b, 20, 20.4) * (1 - THREE.MathUtils.smoothstep(b, 23, 23.6)); c[1] += sh * .10 * Math.sin(b * Math.PI * 4);
    const H = RV('hips'), hb = bones.hips; hb.quaternion.setFromEuler(E.set(hr[0], hr[1], hr[2], 'YXZ'));
    let hy = hip[1]; for (const [s, f] of [['L', fl], ['R', fr]]) { const lj = RV('legU' + s).sub(H).applyQuaternion(hb.quaternion).add(H), dx = f[0] - lj.x - hip[0], dz = f[2] - lj.z - hip[2], m = .474 * .474 - dx * dx - dz * dz; hy = Math.min(hy, Math.sqrt(Math.max(.01, m)) + Math.max(.10, f[1]) - lj.y); }
    hb.position.set(H.x + hip[0], H.y + hy, H.z + hip[2]);
    bones.chest.quaternion.setFromEuler(E.set(c[0], c[1], c[2], 'YXZ')); bones.head.quaternion.setFromEuler(E.set(h[0], h[1], h[2], 'YXZ')); root.updateMatrixWorld(true);
    const cm = bones.chest.matrixWorld, CR = RV('chest');
    for (const [s, k, w] of [['L', -1, HL], ['R', 1, HR]]) { const tg = V(...w).sub(CR).applyMatrix4(cm); limb('armU' + s, 'armF' + s, 'hand' + s, tg, V(k, -.45, -.45).applyQuaternion(wq('chest')), 1.2); bones['hand' + s].quaternion.setFromEuler(E.set(-.15, 0, 0)); }
    for (const [s, k, f] of [['L', -1, fl], ['R', 1, fr]]) { limb('legU' + s, 'legF' + s, 'foot' + s, V(f[0], Math.max(.10, f[1]), f[2]), V(k * .35, 0, 1)); const up = Math.max(0, f[1] - .10); bones['foot' + s].quaternion.copy(wq('legF' + s).invert()).multiply(Q.setFromEuler(E.set(Math.min(.6, up * 2.2), k * .22, 0, 'YXZ'))); }
    root.position.y = arc; root.rotation.y = g('yaw')[0]; root.updateMatrixWorld(true);
    return { face: g('face'), b };
  }
  // ---------- loose parts: ears, tail, scarf, fur lag ----------
  const S = 60, FN = DUR * S, rec = [], pts = { head: V(0, 1.75, 0), chest: V(0, 1.06, .28), tail: V(0, .6, -.3) }, prev = {}, vel = {}, sim = { ear: [[0, 0], [0, 0]], tail: Array.from({ length: 5 }, () => [[0, 0], [0, 0]]), flap: [[0, 0], [0, 0]], fur: V(0, 0, 0) };
  const spr = (s, tg, om, ze) => { for (let q = 0; q < 3; q++) { const h = 1 / S / 3; s[1] += (om * om * (tg - s[0]) - 2 * ze * om * s[1]) * h; s[0] += s[1] * h; } };
  for (let f = -FN / 2; f <= FN; f++) {
    pose(f / S); const loc = {}, ry = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -root.rotation.y);
    for (const [n, bn] of [['head', 'head'], ['chest', 'chest'], ['tail', 'hips']]) { const p = pts[n].clone().sub(RV(bn)).applyMatrix4(bones[bn].matrixWorld), v = prev[n] ? p.clone().sub(prev[n]).multiplyScalar(S) : V(0, 0, 0); prev[n] = p; const vv = v.clone().applyQuaternion(ry); vel[n] = (vel[n] || V(0, 0, 0)).lerp(vv, .5); loc[n] = vel[n]; }
    const cl = (x, m) => Math.max(-m, Math.min(m, x));
    spr(sim.ear[0], cl(loc.head.x * .22 + loc.head.y * .22, .5), 24, .28); spr(sim.ear[1], cl(loc.head.x * .22 - loc.head.y * .22, .5), 24, .28);
    const sway = Math.sin(f / S / BEAT * Math.PI); let px = cl(-loc.tail.x * .35, .5) + sway * .22, py = cl(loc.tail.y * .22, .35);
    sim.tail.forEach((s, i) => { spr(s[0], px, 15 - i, .4); spr(s[1], py, 15 - i, .4); px = s[0][0]; py = s[1][0]; });
    const cr = wq('chest'), ch = V(0, 0, 1).applyQuaternion(cr); // pitch of the chest makes the scarf hang away
    spr(sim.flap[0], cl(Math.max(-.04, -Math.asin(cl(ch.y, 1)) * -.9 * -1) + loc.chest.z * .3 - loc.chest.y * .35, 1.1), 14, .3); spr(sim.flap[1], cl(-loc.chest.x * .45, .8), 12, .28);
    sim.fur.lerp(V(cl(loc.chest.x * .5, .9), cl(loc.chest.y * .4, .9), cl(loc.chest.z * .4, .9)), .35);
    if (f >= 0) rec.push([...sim.ear.map(e => e[0]), ...sim.tail.flatMap(s => [s[0][0], s[1][0]]), sim.flap[0][0], sim.flap[1][0], ...sim.fur.toArray()]);
  }
  return { pose(t, furU) {
    const o = pose(t), f = ((t % DUR + DUR) % DUR) * S, i = Math.floor(f), u = f - i, r = rec[i].map((x, j) => x + (rec[Math.min(FN, i + 1)][j] - x) * u);
    bones.earL.rotation.set(0, 0, r[0]); bones.earR.rotation.set(0, 0, r[1]);
    for (let k = 0; k < 5; k++) bones['tail' + k].rotation.set(r[3 + k * 2] * .7, r[2 + k * 2] * .55, r[2 + k * 2] * .3);
    flaps.forEach((p, k) => p.rotation.set(-Math.max(-.04, r[12]) - .15, 0, r[13] + (k ? .14 : -.14)));
    furU.uVel.value.set(r[14], r[15], r[16]).applyAxisAngle(V(0, 1, 0), 0);
    // blink now and then
    const bl = [6.6, 14.9, 26.6, 38.7].some(x => o.b > x && o.b < x + .22); T.face({ eye: bl ? 0 : o.face[0] < .4 ? 0 : 1, wink: o.face[1] > .5 ? 1 : 0, mouth: Math.max(0, o.face[2]) });
    root.updateMatrixWorld(true); return o;
  } };
}
