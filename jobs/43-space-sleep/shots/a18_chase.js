// Daaham veste noru terichi ventaadaali: when thirsty, open the mouth and chase it.
import { Wd, chaseP, isS, say, show } from './spc.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = chaseP(3.8);
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.6, 8.3], items: [{ o: C, at: [0, 3.3, .7] }, say('THIRSTY?', 0, 5.75, 0.10, '#2f7fd0', { hide: 1.10 }), say('OPEN AND CHASE!', 0, 5.75, 1.14, '#e01b1b')], f: t => C.userData.set((t - 0.00) * .42) });
}
