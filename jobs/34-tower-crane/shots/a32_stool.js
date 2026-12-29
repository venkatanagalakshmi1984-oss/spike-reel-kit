// Idi vinna taatayya stool meeda nilabadi: Taatayya heard this and stands on a stool.
import { Wd, homeS, say, show, stoolP } from './crane.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], who: [['tata', 0, 2.5, 'happy smug - hips', { z: 1.1, y: 1.5, bob: .03 }]], items: [{ o: stoolP(1.3), at: [0, .8, 1.0] }, say('GRANDPA HEARD THIS', 0, 5.65, 0.72, '#8338ec')] });
}
