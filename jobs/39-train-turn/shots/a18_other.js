// Mari oka pattaa nunchi inko pattaaki elaa maarutundi: how does it move from one track to another.
import { Wd, cardQ, flat, pointsP, say, show } from './trn.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const Q = pointsP(3.5);
  return show(stage, dur, { set: ['flat', '#bfe8a8', '#6dbb58', false], cam: [3.0, 9.8, 8.6], items: [{ o: Q, at: [0, 2.9, .4] }, { o: cardQ('?', .9, '#8338ec'), at: [-.2, 4.1, .9], pop: 1.99, sway: [.2, 6] }, say('ONE TRACK TO ANOTHER?', 0, 5.85, 0.47, '#2f7fd0')] });
}
