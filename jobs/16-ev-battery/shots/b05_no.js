// Dongalu kaadu maavayyaa: his niece shakes her head: not thieves.
import { Wd, cross, road, say, show, thiefBag } from './ev.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 9], who: [['lady', -1.0, 2.8, [[0, 'happy up - shrug'], [1.70, 'happy smug grin ONE']], { z: 1.5 }], ['mama', 1.1, 2.7, [[0, 'shock worried wavy UP +sweat'], [1.80, 'dot up tache hips']], { z: 1.5 }]], items: [{ o: thiefBag(1.2), at: [0, 4.6, .9], pop: 0.05, hide: 1.80 }, { o: cross(1.4), at: [0, 4.6, 1.3], pop: 0.50, hide: 1.80 }, say('NO THIEF!', 0, 5.7, 1.80, '#1f9d4d')], shake: [0.50] });
}
