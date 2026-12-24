// Addangaa, niluvugaa: blue lines shoot across, then green lines shoot down.
import { Wd, clamp01, grid, inside, run, spark, zoomIn } from './touch.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const gr = grid(6, 8, 3.7, 5.4); gr.position.set(0, 4.0, 0); scene.add(gr); const h = [spark('happy', .75), spark('happy', .75)]; scene.add(...h);
  return run(stage, dur, zoomIn(dur, 3.6, 10.2, 9.6), t => { const a = clamp01((t - 0.12) / .55), b = clamp01((t - 0.94) / .55); gr.userData.grow(a, b); h[0].position.set(-2 + 4 * a, 6.7 - 5.4 * a, .5); h[1].position.set(-1.85 + 3.7 * b, 6.7 - 5.2 * b, .6); h[0].visible = a > 0 && a < 1; h[1].visible = b > 0 && b < 1; });
}
