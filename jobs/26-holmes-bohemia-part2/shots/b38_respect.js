// Odinchina teliviki ade gurtu: a memory of the brain that beat him.
import { Wd, baker, bulb2, photoI, say, show } from './holmes.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 8.6], who: [['holmes', -.95, 3.1, [[0, 'dot up smile'], [1.70, 'happy up smile wave']], { z: 1.0 }]], items: [{ o: photoI(1.7), at: [.75, 3.5, .7], pulse: [.02, 6] }, { o: bulb2(.8), at: [-.95, 4.45, 1.0], pop: 1.08, pulse: [.06, 9] }, say('SHE BEAT HOLMES!', 0, 5.7, 0.50, '#e01b1b')] });
}
