// America lo Percy Spencer radar machinela meeda pani chesevaadu: Percy Spencer worked on radar machines.
import { REACH, Wd, flat, radarP, say, show } from './micro.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [2.9, 9.8, 8.8], who: [['guy', -.9, 3.1, [[0, 'happy up smile hips shirt:#ffffff hairc:#8b939b'], [1.87, 'happy smug smile REACH shirt:#ffffff hairc:#8b939b']], { z: 1.2 }]], items: [{ o: radarP(2.1), at: [1.0, 2.8, .4], sway: [.03, 4] }, say('PERCY SPENCER', 0, 5.75, 0.79, '#1c1612', { hide: 1.87 }), say('RADAR WORK', 0, 5.75, 1.93, '#2f7fd0')] });
}
