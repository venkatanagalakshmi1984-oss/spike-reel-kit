// Vantagadilo idi pedite amma bayate: with this in the kitchen, Amma stays outside.
import { Wd, doorK, flat, giantM, say, show } from './micro.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#f0a04a'], cam: [2.9, 9.8, 8.7], who: [['amma', 1.15, 2.9, [[0, 'wide angry flat hips'], [1.77, 'wide angry open OPEN']], { z: 1.2 }]], items: [{ o: doorK(2.4), at: [-.65, 2.6, .2] }, { o: giantM(1.5, 'happy'), at: [-.65, 2.2, .5] }, say('AMMA IS OUTSIDE!', 0, 5.75, 1.81, '#e01b1b')], shake: [1.83] });
}
