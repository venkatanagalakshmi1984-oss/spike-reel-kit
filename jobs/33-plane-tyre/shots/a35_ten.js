// Padi adugulu vellaadu tus mallee ade meku: he went ten steps, tuss, the same nail again.
import { Wd, nailP, puffC, runS, say, scootP, show } from './ptyre.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.7, 8.4], items: [{ o: scootP(2.7, '#2a9d8f', false, 'happy'), at: [-2.2, 2.05, .8], mv: [[0.03, 1.23, [-.1, 2.05, .8], 'lin']], hide: 1.28 }, { o: scootP(2.7, '#2a9d8f', true, 'sad'), at: [-.1, 1.95, .8], pop: 1.28 }, { o: puffC(.9), at: [-1.2, 1.5, 1.0], pop: 1.33, mv: [[1.33, 1.83, [-1.5, 2.0, 1.0]]] }, { o: nailP(.55), at: [0, 4.25, 1.0], rot: .3, pop: 2.18, hop: [.06, 9] }, say('10 STEPS...', 0, 5.75, 0.13, '#2f7fd0', { hide: 1.28 }), say('TUSSS!', 0, 5.75, 1.31, '#e01b1b', { hide: 2.18 }), say('THE SAME NAIL!', 0, 5.75, 2.23, '#e01b1b')], shake: [1.33, 2.28] });
}
