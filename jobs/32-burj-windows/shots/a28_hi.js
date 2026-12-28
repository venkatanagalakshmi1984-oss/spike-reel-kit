// Bayata inkokaayana navvutoo hi: outside another man smiles, hi.
import { Wd, cradP, homeS, say, show, winP } from './burjw.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#dfe9f0'), cam: [3.0, 9.4, 8.2], who: [['worker', 0, 2.5, [[0, 'happy up smile hips'], [2.17, 'happy up grin wave']], { z: .7, y: 1.9, bob: .05 }]], items: [{ o: winP(3.2, 'none'), at: [0, 3.1, .4] }, { o: cradP(2.5), at: [0, 1.75, .9] }, say('SOMEONE OUTSIDE...', 0, 5.8, 0.57, '#2f7fd0', { hide: 2.17, z: 1.6 }), say('HI!', 0, 5.8, 2.21, '#e01b1b', { z: 1.6 })], shake: [2.25] });
}
