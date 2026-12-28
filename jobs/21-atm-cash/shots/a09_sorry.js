// Ledante sorry: otherwise it says sorry.
import { Wd, atmP, flat, say, show } from './cash.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.2, 8.3], items: [{ o: atmP(2.6, 'SORRY', 'sad'), at: [0, 2.7, .4], jit: .01 }, say('SORRY!', 0, 5.6, 0.79, '#1c1612')], shake: [0.83] });
}
