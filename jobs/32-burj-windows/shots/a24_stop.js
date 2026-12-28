// Ekkuvagaa unte pani bandh: if it is too strong, no work.
import { Wd, cradP, flat, redX, say, show } from './burjw.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.4, 8.4], items: [{ o: cradP(3.0), at: [0, 2.6, .5] }, { o: redX(1.9), at: [0, 2.7, 1.0], pop: 0.94 }, say('TOO MUCH WIND?', 0, 5.6, 0.15, '#2f7fd0', { hide: 0.90 }), say('NO WORK TODAY!', 0, 5.6, 0.94, '#e01b1b')], shake: [1.00] });
}
