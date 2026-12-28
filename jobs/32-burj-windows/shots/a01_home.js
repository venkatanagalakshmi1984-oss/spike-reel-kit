// Intlo kitikeelu tudavamante: when told to clean the windows at home.
import { REACH, Wd, flat, homeS, say, show, winP } from './burjw.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.8, 8.9], who: [['amma', -1.1, 2.9, 'wide angry open REACH', { z: 1.1 }], ['babai', 1.1, 2.9, 'dot worried flat hips +sweat', { z: 1.1 }]], items: [{ o: winP(1.5, 'sad', 1), at: [0, 3.75, .4] }, say('CLEAN THE WINDOWS!', 0, 5.7, 1.00, '#e01b1b')] });
}
