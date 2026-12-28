// Evaroo paareyaledu: nobody threw them.
import { Wd, flat, say, show, stoneG } from './rail.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.5, 8.6], items: [{ o: stoneG(2.8, 'angry', 3), at: [0, 2.8, .5], jit: .012 }, say('NOBODY THREW US!', 0, 5.6, 0.52, '#1c1612')], shake: [0.55] });
}
