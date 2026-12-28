// Ee paniki computer ledu current koodaa akkarledu: no computer and no electricity is needed.
import { Wd, flat, pcP, plugP, redX, say, show } from './pump.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.6, 8.6], items: [{ o: pcP(1.75, 'sleepy'), at: [-.92, 3.2, .5], pop: 0.47 }, { o: redX(1.4), at: [-.92, 3.2, 1.0], pop: 1.22 }, { o: plugP(1.5), at: [.95, 3.2, .5], pop: 1.60 }, { o: redX(1.2), at: [.95, 3.1, 1.0], pop: 2.17 }, say('NO COMPUTER', 0, 5.6, 0.77, '#e01b1b', { hide: 1.62 }), say('NO POWER NEEDED', 0, 5.6, 1.67, '#e01b1b')], shake: [1.27, 2.17] });
}
