// Annam kosam: for rice.
import { Wd, flat, riceP, say, show } from './sub.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.2, 8.0], items: [{ o: riceP(3.2, 'happy'), at: [0, 3.2, .5], hop: [.1, 9] }, say('FOR RICE!', 0, 5.55, 0.05, '#e01b1b')], shake: [0.17] });
}
