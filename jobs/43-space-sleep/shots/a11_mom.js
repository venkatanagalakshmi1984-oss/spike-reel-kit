// Amma akkada unte padahaaru saarlu nidra lepedi: if Mother were there she would wake us sixteen times.
import { Wd, bagP, isS, say, show, talk } from './spc.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.4, 8.2], who: [['amma', -1.0, 2.8, 'wide angry open UP', { z: 1.0 }]], items: [{ o: bagP(2.0, { m: 'o', tie: true }), at: [.9, 3.3, .8], jit: .02 }, { o: talk('WAKE UP! x 16', 2.0), at: [-.5, 4.05, 1.2], pop: 1.31 }, say('IF MOM WAS THERE...', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.83 }), say('16 WAKE-UP CALLS!', 0, 5.7, 1.91, '#e01b1b')], shake: [1.43, 2.53] });
}
