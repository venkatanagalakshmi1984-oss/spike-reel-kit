// Mari railu malupu elaa tirugutundi: then how does the train turn.
import { Wd, bendP, cardQ, flat, say, show } from './trn.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = bendP(4.0);
  return show(stage, dur, { set: ['flat', '#bfe8a8', '#6dbb58', false], cam: [3.0, 9.8, 8.6], items: [{ o: B, at: [-.15, 3.2, .4] }, { o: cardQ('?', .9), at: [-1.2, 4.6, .9], pop: 1.24, sway: [.2, 6] }, say('THEN HOW DOES IT TURN?', 0, 5.85, 0.50, '#e01b1b')], f: t => B.userData.set((t - 0.00) / 2.6) });
}
