// Daarilo oka kurraadu: on the way a young man passes at night.
import { Wd, london, say, show } from './holmes.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'row', { night: true }), cam: [2.9, 9.8, 8.9], who: [['holmes', -.95, 3.1, 'dot smug smirk hips', { z: 1.0 }], ['boy', 2.7, 2.8, 'dot smug smirk', { z: 1.2, mv: [[0.43, 1.43, .95]], bob: .12, f: 12 }]], items: [say('A YOUNG MAN...', 0, 5.6, 0.89, '#ffd23c')] });
}
