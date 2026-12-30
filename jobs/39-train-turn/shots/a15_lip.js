// Paigaa chakram lopali vaipu oka anchu untundi: also, there is a lip on the inner side of the wheel.
import { Wd, arrow2, flat, say, show, wheelF } from './trn.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.4, 8.1], items: [{ o: wheelF(2.7, 'none', 2), at: [0, 3.0, .5] }, { o: arrow2(.9, '#ffd23c'), at: [-1.3, 4.0, .8], pop: 1.17, bob: [.08, 9] }, say('INSIDE EDGE: A LIP', 0, 5.65, 1.17, '#e01b1b')] });
}
