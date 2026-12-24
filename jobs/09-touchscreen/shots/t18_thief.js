// Velu daggariki raagaane: a masked thief finger tiptoes down toward the grid; the guards freeze.
import { Wd, clamp01, finger, grid, inside, run, spark, zoomIn } from './touch.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const gr = grid(5, 5, 3.6, 3.0); gr.position.set(0, 3.0, -.2); scene.add(gr); const f = finger('thief', 1.35); scene.add(f); const G = [-1.3, 1.3].map(x => { const s = spark('shout', 1.1, true); s.position.set(x, 2.9, .5); scene.add(s); return s; });
  return run(stage, dur, zoomIn(dur, 3.7, 10.2, 9.4), t => { const u = clamp01(t / dur); f.position.set(.12 * Math.sin(t * 7), 7.4 - 3.5 * Wd.ease(u) + .1 * Math.sin(t * 12), .8); f.rotation.z = .1 * Math.sin(t * 7); G.forEach((s, i) => { s.position.x = [-1.3, 1.3][i] + .03 * Math.sin(t * 50); }); });
}
