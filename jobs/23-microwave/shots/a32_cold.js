// Taatayya chaliki vanukutoo adigaadu: Taatayya is shivering with cold.
import { HOLD, Wd, flat, say, show, snow } from './micro.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#5f8fc8'], cam: [2.9, 9.8, 8.7], who: [['tata', 0, 3.1, 'dot worried - HOLD', { z: 1.2, jit: .04 }]], items: [...[[-1.4, 4.5], [1.3, 4.7], [-1.5, 2.8], [1.5, 3.0], [.7, 5.0]].map(([x, y], i) => ({ o: snow(.5), at: [x, y, .8], bob: [.15, 4 + i], spin: 1 })), say('SO COLD!', 0, 5.75, 0.76, '#2f7fd0')] });
}
