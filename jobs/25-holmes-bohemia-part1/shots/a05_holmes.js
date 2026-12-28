// London detective Sherlock Holmes: Holmes on a London street.
import { Wd, london, say, show } from './holmes.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'row'), cam: [2.9, 9.8, 8.6], who: [['holmes', 0, 3.3, [[0, 'dot smug smirk hips'], [1.61, 'happy up smirk ONE']], { z: 1.2 }]], items: [say('LONDON', 0, 5.6, 0.13, '#2f7fd0', { hide: 1.57 }), say('SHERLOCK HOLMES', 0, 5.6, 1.61, '#e01b1b')], shake: [[1.65, .08]] });
}
