// Appudu oka pedda machine vastundi: then a big machine comes.
import { Wd, say, show, sideS, tampP } from './rail.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => sideS(st), cam: [3.0, 9.7, 8.6], items: [{ o: tampP(3.8, 'smug'), at: [4.4, 2.9, .5], mv: [[0.07, 1.27, [0, 2.9, .5], 'out']], hop: [.03, 16] }, say('BIG MACHINE!', 0, 5.6, 1.07, '#e01b1b')], shake: [1.27] });
}
