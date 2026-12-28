// Bayata pedda ring lopala chinna ring: a big outer ring and a small inner ring.
import { Wd, flat, roofTop, say, show } from './stadium.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.1, 9.8, 8.9], items: [{ o: roofTop(3.7, 'o'), at: [0, 3.2, .3], pop: 0.63 }, { o: roofTop(3.7, 'i'), at: [0, 3.2, .5], pop: 1.93 }, say('BIG RING OUTSIDE', 0, 5.85, 0.63, '#e01b1b', { hide: 1.58 }), say('SMALL RING INSIDE', 0, 5.85, 1.61, '#ffd23c')], shake: [0.73] });
}
