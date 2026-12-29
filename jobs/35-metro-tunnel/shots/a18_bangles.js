// Acham gaajulu todiginattu: just like putting on bangles.
import { Wd, armB, flat, say, show } from './metro.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.4, 8.2], items: [{ o: armB(3.8), at: [-.1, 3.0, .5], bob: [.06, 6] }, say('LIKE BANGLES!', 0, 5.6, 0.51, '#8338ec')] });
}
