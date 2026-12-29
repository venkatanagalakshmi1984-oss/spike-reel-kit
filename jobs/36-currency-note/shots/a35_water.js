// Rojoo neellu postoo: watering it every day.
import { REACH, Wd, canM, cottonP, drop, h1, potP2, say, show, yardS } from './note.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => yardS(st), cam: [2.9, 9.6, 8.4], who: [['babai', -1.2, 2.9, 'happy up smile REACH', { z: 1.0 }]], items: [{ o: potP2(1.5), at: [.9, 1.6, 1.0] }, { o: cottonP(1.7, 'happy'), at: [.9, 2.8, .8], hop: [.05, 8] }, { o: canM(1.2), at: [-.35, 3.65, 1.2], rot: -.5, sway: [.06, 6] }, ...Array.from({ length: 8 }, (_, i) => ({ o: drop(.22), at: [.25, 3.6, 1.1], pop: 0.10 + i * .18, mv: [[0.10 + i * .18, 0.55 + i * .18, [.5 + h1(i) * .6, 2.3, 1.1], 'in']], hide: 0.60 + i * .18 })), say('WATER IT DAILY', 0, 5.7, 0.30, '#2f7fd0')] });
}
