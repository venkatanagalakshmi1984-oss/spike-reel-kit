// Idi vinna taatayya mancham meeda kankara parichaadu: Taatayya spreads stones on his cot.
import { Wd, cot, homeS, say, show, stoneS } from './rail.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.7, 8.6], who: [['tata', -.9, 3.0, [[0, 'happy up - ONE'], [1.63, 'happy smug - PUSH']], { z: .6 }]], items: [{ o: cot(3.2), at: [.1, 1.0, 1.0] }, ...Array.from({ length: 9 }, (_, i) => ({ o: stoneS(.46, i), at: [-.7 + i * .22, 5.6, 1.2], mv: [[2.03 + i * .09, 2.48 + i * .09, [-.62 + i * .23, 1.32 + (i % 2) * .16, 1.2], 'in']] })), say('A BRIGHT IDEA', 0, 5.65, 0.53, '#2f7fd0')], shake: [2.83] });
}
