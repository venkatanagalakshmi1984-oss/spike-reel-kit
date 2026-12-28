// Raallu aa baruvuni nela meeda panchestaayi: the stones share the weight over the ground.
import { Wd, cutT, downA, flat, say, show } from './rail.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.8, 8.6], items: [{ o: cutT(3.7), at: [0, 2.6, .3] }, ...[-1.5, -.75, 0, .75, 1.5].map((x, i) => ({ o: downA(.4, '#1f9d4d'), at: [x * .5, 2.9, .9], rot: x * .28, pop: 0.70 + i * .05, mv: [[0.90, 2.10, [x, 1.75, .9]]] })), say('SHARE THE WEIGHT', 0, 5.6, 1.70, '#1f9d4d')] });
}
