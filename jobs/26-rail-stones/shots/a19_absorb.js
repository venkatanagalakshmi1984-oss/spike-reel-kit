// Raallu konchem kadili aa vanukuni taggistaayi: the stones move a little and cut the shaking.
import { Wd, flat, say, show, stoneG } from './rail.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.5], items: [...[[-1.05, 3.6, 1], [.05, 3.75, 7], [1.1, 3.55, 3], [-.6, 2.65, 4], [.55, 2.65, 9]].map(([x, y, i], k) => ({ o: stoneG(1.45, 'happy', i), at: [x, y, .4 + k * .02], mood: [[0, 'worry'], [1.97, 'calm']], hop: [.07, 10 + k * 1.7] })), say('STONES MOVE A BIT', 0, 5.7, 0.22, '#2f7fd0', { hide: 1.92 }), say('LESS SHAKING!', 0, 5.7, 1.97, '#1f9d4d')] });
}
