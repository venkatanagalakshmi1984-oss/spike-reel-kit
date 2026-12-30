// Ekketappudu pattee pattukondi, madhyalo nilabadandi: when you ride, hold the rail and stand in the middle.
import { HOLD, REACH, Wd, arrow2, mallS, railB, say, show, stepG, tick } from './esc.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.5, 8.3], who: [['guy', 0, 1.9, 'happy up smile REACH', { z: 1.2, y: 2.85 }]], items: [{ o: stepG(3.0, 'none'), at: [.06, 2.12, .8] }, { o: railB(1.7), at: [1.25, 3.4, 1.0] }, { o: tick(.9), at: [-1.2, 4.3, 1.2], pop: 1.13 }, { o: arrow2(.7, '#1f9d4d'), at: [-1.2, 3.2, 1.3], pop: 1.91, bob: [.1, 8] }, say('HOLD THE RAIL', 0, 5.7, 0.83, '#1f9d4d', { hide: 1.87 }), say('STAND IN THE MIDDLE', 0, 5.7, 1.91, '#2f7fd0')] });
}
