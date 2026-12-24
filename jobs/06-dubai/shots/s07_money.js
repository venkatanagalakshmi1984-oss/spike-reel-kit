// Anduke aa dabbuto: the king turns the barrel over, and coins pour out into a heap.
import { Wd, actor, barrel, clamp01, coin, desert, h1, run } from './dubai.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  desert(stage); const b = barrel(); b.scale.setScalar(1.35); scene.add(b); const Q = Array.from({ length: 60 }, (_, i) => { const q = coin(.24); scene.add(q); return q; }); const a = await actor(stage, 'king', { a: { eyes: 'happy', brow: 'smug', mouth: 'grin', pose: 'point' } }, [-1.05, 0, 1], 2.4);
  return run(stage, dur, [{ t: 0, pos: [0, 2.7, 10], look: [0, 2.35, 0], fov: 46 }, { t: dur, pos: [0, 2.5, 8.8], look: [0, 2.3, 0], fov: 46 }], t => { const k = Wd.ease(clamp01((t - 0.15) / .4)); b.position.set(.9 + .55 * k, 3.2 + .7 * k, .6); b.rotation.z = 2.0 * k; a.bob(t, .06, 9); Q.forEach((q, i) => { const s = 0.55 + i * .014, u = clamp01((t - s) / .32); const L = Math.floor(Math.sqrt(i)); const X = .75 + (h1(i) - .5) * 1.9 * (1 - (i / 60) * .75), Y = .22 + i / 60 * 1.25; q.visible = t > s; q.position.set(.55 + (X - .55) * u, 3.5 + (Y - 3.5) * u * u, 1.2 + i * .006); q.rotation.z = h1(i) * 6 + (1 - u) * 5; }); });
}
