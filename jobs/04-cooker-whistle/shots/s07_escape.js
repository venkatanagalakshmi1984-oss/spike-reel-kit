// Manta enta penchinaa, aavirai paaripotaayi: giant flame, the water drops grow legs and run off as steam.
import { BASE, Wd, buddy, clamp01, jet, kitchen, liquid, pot, run, stove, thermo } from './kitchen.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage, { shelf: false }); const fl = stove(scene, 0); const p = pot(true); p.position.set(0, BASE, 0); scene.add(p); const w = liquid(.66, .5); w.position.set(0, BASE + .06, 0); scene.add(w); const j = jet(scene, 40, .6);
  const D = Array.from({ length: 9 }, (_, i) => { const b = buddy('drop', 'run', .5); scene.add(b); return b; }); const th = thermo(1.7); th.position.set(-1.0, 3.5, -.3); scene.add(th); th.userData.set(100);
  return run(stage, dur, [{ t: 0, pos: [0, 2.6, 6.8], look: [0, 2.35, 0], fov: 46 }, { t: dur, pos: [0, 2.7, 7.2], look: [0, 2.5, 0], fov: 46 }], t => { const k = clamp01((t - .3) / .9); fl(t, 1 + k * 1.1); w.scale.y = 1 - .55 * clamp01((t - 1.63) / 1.6); j(t, .3 + k * .6, [0, BASE + .7, -.1], 2.8, 1); D.forEach((b, i) => { const s = 1.48 + i * .17, u = Math.max(0, (t - s) / 1.3); if (u <= 0) { b.position.set((i % 5 - 2) * .22, BASE + .34 + Math.abs(Math.sin(t * 9 + i)) * .08, .06 + i * .004); b.scale.setScalar(i < 5 ? .7 : .001); } else { const sd = i % 2 ? 1 : -1; b.position.set((i % 5 - 2) * .22 + sd * u * 1.1, BASE + .6 + u * 2.6, .3 + i * .02); b.scale.set(sd * .95, .95, 1); b.rotation.z = Math.sin(t * 16 + i) * .25; } }); th.userData.set(100 + .6 * Math.sin(t * 40)); });
}
