// Kaneesam pulihora koodaa pettaledu: they did not even give him pulihora.
import { Wd, X, cloudy, flat, leafP, pulihora, say, show } from './holmes.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [2.9, 9.6, 8.5], who: [['groom', -.95, 3.0, [[0, 'dot worried flat BELLY'], [1.35, 'half worried frown BELLY']], { z: 1.0 }]], items: [{ o: leafP(2.0), at: [.7, .75, 1.3] }, { o: cloudy('', 2.5), at: [.7, 3.95, .4], pop: 0.27 }, { o: pulihora(1.45), at: [.72, 4.08, .8], pop: 0.65 }, { o: X(.85), at: [1.2, 3.75, 1.0], pop: 1.35 }, say('NO PULIHORA!', 0, 5.65, 1.37, '#e01b1b')], shake: [1.39] });
}
