// Petrol chindi aa randhraanni taakite: if splashing petrol touches the hole.
import { Wd, boom, dropF, endP, flat, say, show } from './pump.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.5, 8.3], items: [{ o: endP(2.5), at: [.3, 3.8, .3] }, ...[[-1.7, .3, 0], [-1.1, -.2, .1], [1.6, .2, .16], [-1.4, .9, .22]].map(([x, y, d], i) => ({ o: dropF(.5), at: [x, y, .8], mv: [[0.43 + d, 1.23 + d, [[-.02, 3.0], [-.35, 2.7], [1.2, 2.6], [.1, 2.75]][i].concat(.8), 'out']] })), { o: boom('SPLASH', 1.6), at: [-1.0, 3.9, 1.0], pop: 1.28 }, say('PETROL SPLASHES', 0, 5.75, 0.18, '#e01b1b')], shake: [1.31] });
}
