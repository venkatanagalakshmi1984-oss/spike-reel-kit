// Teacher chaalaa baagundi: the teacher says very good.
import { Wd, classS, paperP, say, show } from './pencil.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => classS(st, 'EXAM'), cam: [2.9, 9.6, 8.6], who: [['lady', -.5, 3.1, 'happy up grin OPEN', { z: 1.1 }]], items: [{ o: paperP(1.2, 'VERY\nGOOD'), at: [1.1, 3.4, 1.0], pop: 0.17, rot: -.08 }, say('VERY GOOD!', 0, 5.75, 0.86, '#1f9d4d')] });
}
