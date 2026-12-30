// Anusaktito nadichevi nelala tarabadi neellalone undagalavu: nuclear ones can stay under water for months.
import { Wd, atomP, calP, deepS, say, show, subP } from './sub.js';
export async function build({ dur = 3.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.5, 8.3], items: [{ o: subP(3.2, 'smug'), at: [0, 2.95, .5], bob: [.08, 3] }, { o: atomP(1.3), at: [-.95, 4.5, .7], pop: 0.20, sway: [.3, 3] }, { o: calP(1.3, 'MONTHS', '3'), at: [.95, 4.5, .7], pop: 1.70 }, say('NUCLEAR SUBMARINES', 0, 5.7, 0.20, '#1f9d4d', { hide: 1.66 }), say('STAY DOWN FOR MONTHS', 0, 5.7, 1.70, '#e01b1b')] });
}
