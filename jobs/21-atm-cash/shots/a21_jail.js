// Vaatiki adi jailu: that is a jail for them.
import { Wd, flat, jail, noteP, say, show } from './cash.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#6a7686', '#2a323d'], cam: [3.0, 9.4, 8.4], items: [{ o: noteP(1.9, '500', 'sad'), at: [-.45, 3.6, .3] }, { o: noteP(1.9, '500', 'worry', { torn: 1 }), at: [.45, 2.5, .4] }, { o: jail(3.4), at: [0, 7.6, .8], mv: [[0.40, 0.66, [0, 3.05, .8], 'in']] }, say('JAIL!', 0, 5.6, 0.70, '#e01b1b')], shake: [[0.66, .1]] });
}
