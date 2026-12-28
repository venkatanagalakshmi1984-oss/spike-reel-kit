// Good night Mister Sherlock Holmes: the young man says good night.
import { Wd, flat, london, say, show } from './holmes.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'row', { night: true }), cam: [2.9, 9.6, 8.3], who: [['boy', .8, 3.1, [[0, 'happy smug grin wave'], [1.50, 'dot smug smirk wave']], { z: 1.2 }], ['holmes', -.95, 3.1, [[0, 'dot up flat'], [0.80, 'wide up open']], { z: .7 }]], items: [say('GOOD NIGHT,\nMR HOLMES!', 0, 5.45, 0.14, '#2f7fd0')] });
}
