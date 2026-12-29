// Kaani 1928 lo okaayana eedukuntoo vellaadu: but in 1928 a man swam through it.
import { Wd, calP, say, seaV, show, swimP } from './canal.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => seaV(st, 900), cam: [3.0, 9.6, 8.4], items: [{ o: calP(1.6, 'YEAR', '1928'), at: [0, 4.35, .5], pop: 0.53 }, { o: swimP(2.4), at: [-3.2, 2.55, .8], mv: [[1.93, 3.73, [.3, 2.55, .8], 'lin']], hop: [.08, 7] }, say('BUT IN 1928...', 0, 5.8, 0.50, '#2f7fd0', { hide: 2.06 }), say('A MAN SWAM IT!', 0, 5.8, 2.10, '#e01b1b')] });
}
