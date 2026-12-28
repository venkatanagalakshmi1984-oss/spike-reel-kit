// Tyre peladaa: won't the tyre burst.
import { Wd, flat, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 0.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.3, 8.5], items: [{ o: tyreGuy(2.7, 'new', 'worry'), at: [0, 2.8, .5], jit: .014 }, say('WILL IT BURST?', 0, 5.6, 0.08, '#ffd23c')] });
}
