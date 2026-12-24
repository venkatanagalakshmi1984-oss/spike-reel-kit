// Ilaa sekanu ki noota iravai saarlu check chestundi: one second on the stopwatch, the counter races to 120.
import { Wd, bubble, chip, clamp01, counter, run, watch, yard, zoomIn } from './touch.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const w = watch(2.35); w.position.set(-.95, 4.9, 0); scene.add(w); const c = counter(1.9, 1.05); c.position.set(1.0, 5.6, .5); scene.add(c); const l = bubble('CHECKS', 1.7, .62, { px: 240 }); l.position.set(1.0, 4.55, .5); scene.add(l); const p = chip('happy', 2.1); scene.add(p);
  return run(stage, dur, zoomIn(dur, 3.4, 10.4, 9.4), t => { const u = clamp01((t - .15) / (1.75 - .15)); w.userData.hand.rotation.z = -6.283 * u; c.userData.set(String(Math.round(120 * u))); c.scale.setScalar(u >= 1 ? 1 + .06 * Math.sin(t * 18) : 1); w.rotation.z = u < 1 ? .05 * Math.sin(t * 40) : 0; p.position.set(.55 + .5 * Math.sin(t * 16) * (u < 1 ? 1 : 0), 2.75 + .1 * Math.abs(Math.sin(t * 20)), 1.4); });
}
