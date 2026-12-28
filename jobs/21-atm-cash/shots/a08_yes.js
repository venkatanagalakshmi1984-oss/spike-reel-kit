// Bank sare antene pani modalu: work starts only when the bank says yes.
import { Wd, bankP, flat, say, show, tick } from './cash.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.7], items: [{ o: bankP(3.0), at: [0, 2.95, .3], hop: [.06, 9] }, { o: tick(1.5), at: [.9, 4.2, 1.0], pop: 0.39 }, say('BANK: YES!', 0, 5.7, 0.42, '#1f9d4d', { hide: 1.02 }), say('START WORK!', 0, 5.7, 1.05, '#ffd23c')], shake: [0.47] });
}
