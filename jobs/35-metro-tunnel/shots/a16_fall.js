// Mari paina nela kooladaa: won't the ground above fall down.
import { T, Wd, carPic, cutS, holeP, rockP, say, show } from './metro.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cutS(st, 760, true), cam: [3.0, 9.7, 8.5], items: [{ o: holeP(6, 1.4), at: [0, 1.75, .3] }, { o: carPic(1.3, '#e63946', 'worry'), at: [-1.1, 3.65, .6], jit: .03 }, { o: carPic(1.3, '#2f7fd0', 'worry'), at: [.9, 3.65, .6], jit: .03 }, { o: rockP(.4, 1, '#8a5a34'), at: [-.4, 2.5, .7], mv: [[0.87, 1.37, [-.4, 1.3, .7], 'in']] }, { o: rockP(.5, 2, '#8a5a34'), at: [.7, 2.5, .7], mv: [[1.17, 1.67, [.7, 1.3, .7], 'in']] }, say('WON\'T THE GROUND FALL?', 0, 5.8, 0.86, '#e01b1b')], shake: [0.92, 1.42] });
}
