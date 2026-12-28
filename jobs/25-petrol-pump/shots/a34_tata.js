// Maa taatayya kadupu nindi bhojanam daggara tak annaadu: Taatayya is full at lunch and says tak.
import { Wd, boom, homeS, plateF, say, show } from './pump.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.7, 8.6], who: [['tata', 0, 3.2, [[0, 'happy up - BELLY'], [2.60, 'shock up - PUSH']], { z: .9 }]], items: [{ o: plateF(2.3), at: [0, .95, 1.4] }, { o: boom('TAK!', 1.6), at: [1.0, 4.2, 1.2], pop: 2.67 }, say('TUMMY FULL', 0, 5.7, 0.79, '#1f9d4d')], shake: [2.70] });
}
