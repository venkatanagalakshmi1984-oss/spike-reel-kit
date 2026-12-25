// Tarvaata aa rubber ni pedda rollerlu: a thick black lump goes in between two rollers and comes out thin.
import { Wd, faced, factory, roll, say, sheet, show } from './tyre.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const A = sheet(3, .9), B = sheet(3, .22);
  return show(stage, dur, { set: 'factory', cam: [3.0, 10, 9], items: [{ o: A, at: [-3.4, 3.1, 0], mv: [[0, dur, [-1.5, 3.1, 0], 'lin']] }, { o: B, at: [-1.4, 3.1, 0], mv: [[.3, dur, [1.7, 3.1, 0], 'lin']] }, { o: faced(roll(2.2), 'happy', 0), at: [0, 4.4, .6], spin: -4 }, { o: roll(2.2), at: [0, 1.8, .6], spin: 4 }, say('ROLLERS', 0, 6.1, 1.07, '#ffd23c')] });
}
