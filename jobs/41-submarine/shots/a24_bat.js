// Gabbilam laagaa: like a bat.
import { Wd, batP, flat, say, show } from './sub.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#3a3f7a', '#15183a', false], cam: [3.0, 9.2, 8.1], items: [{ o: batP(3.4), at: [0, 3.5, .5], bob: [.16, 11] }, say('LIKE A BAT!', 0, 5.55, 0.05, '#8338ec')] });
}
