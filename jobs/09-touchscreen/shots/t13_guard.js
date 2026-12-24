// Aa vala lo konchem current eppudoo kaapalaa kaastundi: spark watchmen with caps and sticks march along the lines all day.
import { Wd, bubble, grid, inside, popIn, run, spark, zoomIn } from './touch.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const gr = grid(5, 5, 3.6, 4.0); gr.position.set(0, 4.35, 0); scene.add(gr); const G = Array.from({ length: 6 }, () => { const s = spark('happy', 1.05, true); scene.add(s); return s; }); const lb = bubble('24 HOURS DUTY', 3.4, .8, { px: 140, bg: '#ffbe0b' }); lb.position.set(0, 6.85, .9); scene.add(lb);
  return run(stage, dur, zoomIn(dur, 3.8, 10.4, 9.6), t => { G.forEach((s, i) => { const r = i % 3, d = r % 2 ? -1 : 1; const u = ((t * .24 + (i > 2 ? .5 : 0) + r * .13) % 1); s.position.set(d * (-2.7 + 5.4 * u), 5.7 - r * 1.35 + .08 * Math.abs(Math.sin(t * 9 + i)), .5); s.rotation.z = .09 * Math.sin(t * 9 + i); }); lb.scale.setScalar(popIn(t, 1.79)); });
}
