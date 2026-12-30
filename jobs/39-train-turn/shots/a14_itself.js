// Railu tananta taane tirugutundi: the train turns by itself.
import { Wd, bendP, flat, say, show } from './trn.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = bendP(4.2);
  return show(stage, dur, { set: ['flat', '#bfe8a8', '#6dbb58', false], cam: [3.0, 9.8, 8.6], items: [{ o: B, at: [-.15, 3.2, .4] }, say('IT TURNS BY ITSELF!', 0, 5.85, 0.53, '#e01b1b')], shake: [1.48], f: t => B.userData.set((t - -0.17) / 3.4 + .1) });
}
