// Enta tinnaa kadupu nindadu: however much it eats it is never full.
import { HOLD, Wd, homeS, plateD, say, show, tbmF } from './metro.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.3], who: [['amma', -1.15, 2.9, 'wide worried open HOLD', { z: 1.0 }]], items: [{ o: tbmF(2.4, 'sad'), at: [.6, 3.2, .5], hop: [.05, 7] }, ...[0, 1, 2].map(i => ({ o: plateD(1.0), at: [.6, 1.35 + i * .16, 1.0 + i * .02], pop: 0.07 + i * .12 })), say('NEVER FULL!', 0, 5.65, 0.61, '#e01b1b')] });
}
