// Irene andi aa photo mee attagaariki pampistaa: I will send that photo to your mother-in-law.
import { REACH, Wd, flat, letterP, photoK, say, show } from './holmes.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd3e4', '#e0527f'], cam: [2.9, 9.6, 8.6], who: [['irene', -.75, 3.2, [[0, 'dot smug smirk hips'], [0.83, 'dot angry shout REACH'], [1.97, 'dot smug smirk REACH']], { z: 1.0 }]], items: [{ o: letterP(1.9, 'ATTAGARU'), at: [.8, 3.45, 1.3], pop: 0.77, sway: [.06, 7] }, { o: photoK(.95), at: [1.45, 4.55, 1.1], pop: 0.95, rot: .15 }, say('TO MOTHER-IN-LAW!', 0, 5.6, 1.53, '#e01b1b')], shake: [1.97] });
}
