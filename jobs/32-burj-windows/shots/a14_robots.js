// Mari tudavadaaniki robolu laserlaa kaadu: so, robots and lasers to clean? No.
import { Wd, flat, lasP, redX, robP, say, show } from './burjw.js';
export async function build({ dur = 3.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.6, 8.5], items: [{ o: robP(1.7, 'smug'), at: [-.9, 2.9, .5], pop: 1.37, hop: [.06, 9] }, { o: lasP(1.7), at: [.95, 2.9, .5], pop: 2.17 }, { o: redX(1.5), at: [-.9, 2.9, 1.0], pop: 3.06 }, { o: redX(1.5), at: [.95, 2.9, 1.0], pop: 3.17 }, say('HOW DO THEY CLEAN?', 0, 5.7, 0.37, '#2f7fd0', { hide: 1.37 }), say('ROBOTS? LASERS?', 0, 5.7, 1.42, '#ffd23c', { hide: 3.02 }), say('NO!', 0, 5.7, 3.06, '#e01b1b')], shake: [3.09] });
}
