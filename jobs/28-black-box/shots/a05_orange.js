// Daani rangu naarinja: its colour is orange.
import { Wd, bbP, cloudy, flat, say, show, starP } from './bbox.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8fd8f5', '#2f7fd0'], cam: [3.0, 9.5, 8.3], items: [{ o: bbP(3.3, 'happy'), at: [0, 2.8, .5], pop: 1.13, pulse: [.03, 9] }, { o: cloudy('?', 2.2), at: [0, 3.0, .4], hide: 1.13 }, ...[[-1.4, 4.2], [1.4, 4.3], [-1.4, 1.4], [1.4, 1.4]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .8], pop: 1.33 + i * .08, spin: 1.5 })), say('ITS COLOUR?', 0, 5.7, 0.33, '#1c1612', { hide: 1.13 }), say('ORANGE!', 0, 5.7, 1.21, '#ff7a1a')], shake: [[1.23, .1]] });
}
