// Current ki daari undadu: the sparks run into the thick wool and bounce back.
import { Wd, bubble, finger, inside, popIn, run, spark, zoomIn } from './touch.js';
export async function build({ dur = 0.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const f = finger('glove', 2.6); f.position.set(0, 3.5, 0); scene.add(f); const S = [-1.4, 0, 1.4].map(x => { const s = spark('shout', 1.0); scene.add(s); return [s, x]; }); const b = bubble('NO ENTRY', 2.7, .85, { px: 200, bg: '#e01b1b', fg: '#fff' }); b.position.set(0, 4.25, 1.4); scene.add(b);
  return run(stage, dur, zoomIn(dur, 3.5, 9.8, 9.2), t => { S.forEach(([s, x], i) => { const u = Math.abs(Math.sin(t * 6 + i * .7)); s.position.set(x, 1.75 + 1.05 * u, 1); s.scale.set(1 + (u > .9 ? .25 : 0), u > .9 ? .75 : 1, 1); }); b.scale.setScalar(popIn(t, 0.30)); });
}
