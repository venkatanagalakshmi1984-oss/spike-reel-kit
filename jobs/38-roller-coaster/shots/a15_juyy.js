// Juyy: whoosh.
import { Wd, bigCar, say, show, skyS, speedL } from './coaster.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [2.8, 9.4, 8.3], items: [{ o: speedL(5, 4), at: [.8, 3.4, .3], rot: -.75, mv: [[-0.03, 1.47, [-1.0, 5.0, .3], 'lin']] }, { o: bigCar(2.9, [['babai', 'o', 1], ['pinni', 'h', 1]]), at: [-.5, 3.8, .6], rot: -.6, mv: [[0.07, 1.37, [.25, 3.1, .6]]], jit: .025 }, say('JUYYYY!', 0, 5.75, 0.11, '#e01b1b')], shake: [0.17, 0.67] });
}
