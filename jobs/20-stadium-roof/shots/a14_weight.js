// Baruvu bayati ring ki veltundi: the weight goes to the outer ring.
import { Wd, arrow2, cutP, flat, say, show } from './stadium.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#f0a04a'], cam: [3.0, 9.8, 8.9], items: [{ o: cutP(3.9), at: [0, 3.0, .3] }, ...[-1, 1].map(s => ({ o: arrow2(.9, '#e01b1b'), at: [s * .55, 4.2, .9], rot: s > 0 ? .2 : Math.PI - .2, pop: 0.87, mv: [[0.97, 1.77, [s * 1.35, 4.45, .9]]] })), say('THE WEIGHT', 0, 5.7, 0.17, '#ffd23c', { hide: 0.87 }), say('OUTER RING', 0, 5.7, 0.92, '#e01b1b')] });
}
