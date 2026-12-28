// Amma suitcase lo battalu kukkinattu: like Amma packing clothes into a suitcase.
import { Wd, homeS, say, show, suitP } from './rail.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.7, 8.6], who: [['amma', 0, 3.6, 'wide angry grin PUSH +sweat', { z: .6, bob: .16, f: 12 }]], items: [{ o: suitP(2.3), at: [0, 1.0, 1.2], hop: [.05, 12] }, say('LIKE MOM PACKING!', 0, 5.6, 0.63, '#8338ec')] });
}
