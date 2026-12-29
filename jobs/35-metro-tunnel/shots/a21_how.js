// Munduki elaa veltundi: how does it go forward.
import { Wd, mark2, say, show, tbmS, tubeS } from './metro.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => tubeS(st), cam: [3.0, 9.6, 8.4], items: [{ o: tbmS(3.45, 'worry'), at: [0, 2.9, .5] }, { o: mark2('?'), at: [-1.1, 4.4, .9], pop: 0.37, bob: [.1, 6] }, { o: mark2('?', '#2f7fd0'), at: [1.1, 4.4, .9], pop: 0.57, bob: [.1, 7] }, say('HOW DOES IT MOVE?', 0, 5.7, 0.51, '#e01b1b')] });
}
