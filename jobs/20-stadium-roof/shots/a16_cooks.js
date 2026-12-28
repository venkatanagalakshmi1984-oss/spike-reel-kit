// Pellilo vantavaalla laagaa kanipincharu: like wedding cooks, never seen.
import { Wd, curtain, flat, potB, say, show } from './stadium.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [2.9, 9.6, 8.7], who: [['worker', .25, 3.0, [[0, 'dot up smile hips shirt:#ffffff'], [1.70, 'wide up open wave shirt:#ffffff']], { z: .5, mv: [[0.60, 1.10, .95]] }]], items: [{ o: curtain(2.3), at: [-.75, 2.6, .9] }, { o: potB(1.3), at: [1.05, 1.45, 1.2] }, say('WEDDING COOKS', 0, 5.7, 0.10, '#8338ec', { hide: 1.60 }), say('NEVER SEEN!', 0, 5.7, 1.68, '#e01b1b')] });
}
