// Madhyalo steel cables: steel cables join the rings.
import { Wd, flat, roofTop, say, show } from './stadium.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.1, 9.6, 8.7], items: [{ o: roofTop(3.7, 'oi'), at: [0, 3.2, .3] }, { o: roofTop(3.7, 'oic'), at: [0, 3.2, .35], pop: 0.81 }, say('STEEL CABLES', 0, 5.75, 0.83, '#1c1612')], shake: [0.93] });
}
