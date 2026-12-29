// Sarassu ettulo undi, neellu tamantata taame kindaki vastaayi: the lake is high up, the water comes down by itself.
import { Wd, arrow2, drop, lakeS, say, show } from './canal.js';
export async function build({ dur = 3.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => lakeS(st), cam: [3.0, 9.6, 8.4], items: [...Array.from({ length: 9 }, (_, i) => ({ o: drop(.34, 'happy'), at: [.25, 3.95, .8], pop: 1.63 + i * .2, mv: [[1.63 + i * .2, 1.98 + i * .2, [-.25, 4.05, .8], 'lin'], [1.98 + i * .2, 2.93 + i * .2, [-1.0, 2.2, .8], 'in']], hide: 3.03 + i * .2 })), { o: arrow2(1.1, '#e01b1b'), at: [-1.2, 3.6, .9], rot: -2.1, pop: 2.63, bob: [.1, 8] }, say('THE LAKE IS UP HIGH', 0, 5.75, 0.23, '#2f7fd0', { hide: 1.51 }), say('WATER FLOWS DOWN ITSELF', 0, 5.75, 1.56, '#e01b1b')] });
}
