// Goda ready: the wall flexes with a tick.
import { Wd, burst, flat, say, show, slab, tick } from './park.js';
export async function build({ dur = 1.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 60, '#ffe14a', .09);
  return show(stage, dur, { set: ['flat', '#d9ffd0', '#6cc46a'], cam: [3.1, 9.2, 8.6], items: [{ o: slab(3.5, 'happy'), at: [0, 3.2, .2], hop: [.12, 10] }, { o: tick(1.4), at: [1.0, 2.2, .8], pop: 0.43 }, say('WALL READY!', 0, 5.4, 0.03, '#1f9d4d')], f: t => b(t, 0.13, [0, 3.6, .8], 3) });
}
