// Ae adda geeta, ae niluvu geeta: the chip scans the cross lines one by one, then the standing lines.
import { Wd, bubble, chip, clamp01, grid, inside, popIn, run, zoomIn } from './touch.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const gr = grid(5, 6, 3.4, 3.6); gr.position.set(0, 4.6, 0); scene.add(gr); const c = chip('angry', 1.35); c.position.set(-1.0, .8, 1); scene.add(c); const L = [bubble('ROW ?', 1.9, .7, { px: 260, bg: '#ff5d5d', fg: '#fff' }), bubble('COLUMN ?', 2.0, .62, { px: 190, bg: '#2f7fd0', fg: '#fff' })]; L.forEach(b => { b.position.set(.8, .75, 1.1); scene.add(b); });
  return run(stage, dur, zoomIn(dur, 3.6, 10, 9.4), t => { const o = t > 0.62; const r = Math.min(3, Math.floor(clamp01((t - .03) / .5) * 6)), k = Math.min(3, Math.floor(clamp01((t - 0.64) / .6) * 6)); gr.userData.lit(o ? k : -1, r); L[0].scale.setScalar(o ? .0001 : popIn(t, 0.12)); L[1].scale.setScalar(popIn(t, 0.68)); c.position.y = .75 + .06 * Math.abs(Math.sin(t * 10)); });
}
