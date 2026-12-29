// Kara kara kara: crunch crunch crunch.
import { Wd, flat, say, show, tbmF } from './metro.js';
export async function build({ dur = 0.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmF(4.2, 'angry');
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 8.9, 7.9], items: [{ o: M, at: [0, 2.9, .5], jit: .05 }, say('KARA KARA KARA!', 0, 5.6, 0.06, '#e01b1b')], f: t => M.userData.turn(-t * 6), shake: [0.07, 0.23, 0.37] });
}
