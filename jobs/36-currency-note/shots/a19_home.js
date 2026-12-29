// Maa intlo kaadu, paapam: not in our house, poor thing.
import { Wd, crayN, homeS, redX, say, show } from './note.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.3], who: [['babai', -1.05, 2.9, 'dot worried sad hips', { z: 1.0 }]], items: [{ o: crayN(1.9), at: [.72, 3.0, .9], sway: [.05, 5] }, { o: redX(1.4), at: [.72, 3.1, 1.3], pop: 0.53 }, say('NOT IN OUR HOUSE!', 0, 5.6, 0.17, '#e01b1b')], shake: [0.57] });
}
