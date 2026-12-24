// Rainbow laagaa gaalloki chimmutundi: the ship shoots a giant arc of sand, with a real rainbow behind it.
import { Wd, canvasTex, clamp01, decal, h1, isle, puffs, run, sea, ship, spray } from './sea.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const s = ship({ load: 1.2, face: 'shout' }); s.position.set(-4.4, 0, 0); s.scale.setScalar(.72); scene.add(s); const sp = spray(scene, 1100, .11); const I = isle(1.7, .35); I.position.set(2.6, 0, 0); scene.add(I); const pf = puffs(scene, 12, '#f0d9a0', .8);
  const rb = decal(canvasTex(1024, 540, g => { ['#ff4b4b', '#ff9f2e', '#ffe14a', '#57d06a', '#4aa8ff', '#8a5cf0'].forEach((c, i) => { g.beginPath(); g.arc(512, 530, 490 - i * 34, Math.PI, 0); g.lineWidth = 36; g.strokeStyle = c; g.stroke(); }); }), 6.2, 3.27, { lit: 1, opacity: .8 }); rb.position.set(.6, 2.6, -2.5); scene.add(rb);
  return run(stage, dur, [{ t: 0, pos: [.2, 3.2, 15], look: [.2, 2.6, 0], fov: 46 }, { t: dur, pos: [.4, 3.0, 13.6], look: [.4, 2.6, 0], fov: 46 }], t => { wv(t); sp(t, clamp01(t / .3), [-1.3, 2.2, 0], [2.6, .4, 0], 1.9, 1.0); rb.material.opacity = .8 * clamp01((t - 0.14) / .3); pf.forEach((p, i) => { const u = (h1(i) + t) % 1; p.position.set(2.6 + (h1(i + 4) - .5) * 2, .4 + u, .8); p.material.opacity = (1 - u) * .5; }); });
}
