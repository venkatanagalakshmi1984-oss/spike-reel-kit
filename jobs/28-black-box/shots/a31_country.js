// Aayana desame: was his own country.
import { Wd, ausP, flat, say, show } from './bbox.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8fd8f5', '#2f7fd0'], cam: [3.0, 9.4, 8.4], items: [{ o: ausP(3.4, 'happy'), at: [0, 2.8, .5], hop: [.08, 9] }, say('HIS OWN COUNTRY!', 0, 5.6, 0.10, '#e01b1b')] });
}
