// Chocolatelu iche machine nunchi: from a chocolate machine.
import { Wd, chocP, flat, say, show, vend } from './cash.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0c2', '#c9743a'], cam: [3.0, 9.6, 8.6], items: [{ o: vend(2.7, 'choc', 'happy'), at: [0, 3.05, .4], hop: [.05, 9] }, { o: chocP(.9), at: [0, 1.95, .8], pop: 0.90, mv: [[0.95, 1.40, [1.35, 2.5, 1.3], 'out']], spin: 1 }, say('CHOCOLATE MACHINE', 0, 5.75, 0.10, '#8338ec')] });
}
