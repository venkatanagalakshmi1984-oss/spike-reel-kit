// Modatlo aayana boss ki assalu nachchaledu aa pani vadiley: at first his boss did not like it, drop that work.
import { T, Wd, deskP, flat, homeS, recP, say, show } from './bbox.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#d9e2ea'), cam: [2.9, 9.7, 8.5], who: [['boss', .7, 3.1, [[0, 'dot angry flat hips shirt:#4a4f57'], [2.63, 'wide angry shout PUSH shirt:#4a4f57']], { z: .8 }]], items: [{ o: deskP(2.7), at: [.4, .85, 1.2] }, { o: recP(1.1, 'sad'), at: [-.6, 1.75, 1.4] }, say('BOSS DIDN\'T LIKE IT', 0, 5.7, 0.77, '#2f7fd0', { hide: 2.63 }), say('DROP THAT WORK!', 0, 5.7, 2.69, '#e01b1b')], shake: [2.73] });
}
