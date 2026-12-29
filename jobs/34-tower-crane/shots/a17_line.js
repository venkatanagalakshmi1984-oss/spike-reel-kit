// Rojoo goda meeda geeta geesukuntunnaadu: he draws a line on the wall every day.
import { REACH, Wd, flat, marksP, say, show } from './crane.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9c4', '#f4b469'], cam: [2.9, 9.4, 8.3], who: [['guy', -.85, 2.8, 'happy up smile REACH', { z: 1.1 }]], items: [{ o: marksP(1.7), at: [.8, 2.6, .5], pop: 1.07 }, say('EVERY DAY, A LINE', 0, 5.6, 1.13, '#2f7fd0')] });
}
