// Andarikee ide bhayam: everybody has the same fear.
import { HOLD, Wd, flat, say, show } from './lift.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [2.9, 9.8, 8.8], who: [['babai', -1.1, 2.8, 'shock worried wavy HOLD +sweat', { z: 1.1, jit: .015 }], ['pinni', 0, 2.6, 'shock worried open HOLD +sweat', { z: 1.3, jit: .015 }], ['mama', 1.1, 2.8, 'shock worried - HOLD +sweat', { z: 1.1, jit: .015 }]], items: [say('SAME FEAR!', 0, 5.4, 0.78, '#ffd23c')] });
}
