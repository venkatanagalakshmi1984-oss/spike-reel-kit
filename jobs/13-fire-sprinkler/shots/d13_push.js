// Neellu tostoone untaayi, Talupu tiy: the drops push and shout, open the door.
import { Wd, drop, flat, say, show } from './sprink.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5b9de0'], cam: [3.1, 9.6, 8.8], items: [...[[-1.1, 3.4], [0, 3.9], [1.1, 3.4], [-.55, 2.4], [.55, 2.4]].map(([x, y], i) => ({ o: drop(1.2, i % 2 ? 'angry' : 'shout'), at: [x, y, .3 + i * .05], hop: [.15, 8 + i], jit: .02 })), say('OPEN THE DOOR!', 0, 5.7, 2.02, '#e01b1b')], shake: [2.07, 2.37] });
}
