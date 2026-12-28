// Avi arigipote tyre maarche time: when they wear out it is time to change the tyre.
import { Wd, clock3, flat, grooP, say, show } from './ptyre.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.4], items: [{ o: grooP(2.0, true, 'sad'), at: [-.75, 2.8, .5] }, { o: clock3(1.5), at: [1.05, 3.6, .7], pop: 1.10 }, say('LINES GONE?', 0, 5.7, 0.10, '#1c1612', { hide: 1.10 }), say('TIME TO CHANGE!', 0, 5.7, 1.14, '#e01b1b')] });
}
