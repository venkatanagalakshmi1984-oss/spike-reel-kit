// Gaali kaavaali kitikee terichaaru: I need air, and they open the window.
import { HOLD, Wd, panelP, salon, say, show, winP } from './holmes.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => salon(st), cam: [2.9, 9.8, 8.8], who: [['fatherr', .5, 3.1, [[0, 'half worried open HOLD'], [1.47, 'half smug smirk hips']], { z: .9 }]], items: [{ o: winP(2.0), at: [-1.5, 4.1, -3.1] }, { o: winP(2.0, true), at: [-1.5, 4.1, -3.05], pop: 1.45 }, { o: panelP(2.15), at: [1.7, 4.6, -3.1] }, say('I NEED AIR!', 0, 5.7, 0.17, '#2f7fd0', { hide: 1.37 }), say('WINDOW OPEN!', 0, 5.7, 1.47, '#1f9d4d')] });
}
