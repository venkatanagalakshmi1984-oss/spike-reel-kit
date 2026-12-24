// Konchem current dongilistundi: the finger touches the net and sparks fly into it.
import { Wd, dots, finger, grid, h1, inside, run, spark, zoomIn } from './touch.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const gr = grid(5, 5, 3.6, 3.0); gr.position.set(0, 2.9, -.2); scene.add(gr); const f = finger('thief', 1.5); scene.add(f); const S = Array.from({ length: 8 }, () => { const s = spark('shout', .62); scene.add(s); return s; }); const d = dots(scene, 60, { r: .05, color: '#ffe14a', glow: 1 });
  return run(stage, dur, zoomIn(dur, 3.6, 9.8, 9.0), t => { f.position.set(0, 3.0, .7); f.scale.setScalar(1 + .04 * Math.sin(t * 20)); S.forEach((s, i) => { const u = (t * .9 + i / 8) % 1; const x = (i % 2 ? 1 : -1) * (2.0 - 1.75 * u); s.position.set(x, 1.8 + (i % 4) * .55 * (1 - u) + 1.6 * u * u, 1.1); s.scale.setScalar(1 - .75 * u * u); }); for (let i = 0; i < 60; i++) { const u = (h1(i) + t * 1.7) % 1, a = h1(i + 8) * 6.28; d.put(i, Math.cos(a) * u * 1.3, 3.05 + Math.sin(a) * u * 1.0, 1, 1 - u); } }, { shake: () => .015 });
}
