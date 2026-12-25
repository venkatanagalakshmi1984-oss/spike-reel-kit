// Oka pedda machine bhoomilo sannagaa lotugaa tavvutundi: a big digger lowers its claw into a thin deep trench.
import { G, Wd, burst, clamp01, claw, digger, ground, say, show, slot } from './park.js';
export async function build({ dur = 4.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const T = slot(.75, '#3b2413'); scene.add(T); const D = burst(scene, 40, '#8a5a2b', .1); const c = claw(.95); scene.add(c); const cb = slot(.07, '#1c1612', -.7); scene.add(cb);
  return show(stage, dur, { set: 'none', cam: [3.4, 10.6, 9.4], items: [{ o: digger(3.0), at: [-.15, 5.35, -.8], jit: .012 }, say('THIN', -1.1, 3.4, 1.29, '#ffffff', { w: 1.5 }), say('DEEP!', -1.1, 1.9, 2.72, '#ffd23c', { w: 1.6 })], f: t => { const u = clamp01((t - 0.43) / 3.2), d = 3.6 * u, y = G - d + .5 + .25 * Math.sin(t * 7) * (u < 1 ? 1 : 0); T.userData.fill(.6, G - d - .25, G); c.position.set(.6, Math.min(y, 4.9), -.6); cb.userData.fill(.6, Math.min(y, 4.9) + .8, 6.4); D(t, 0.93, [.6, 4.6, 0], 1.3, .7); } });
}
