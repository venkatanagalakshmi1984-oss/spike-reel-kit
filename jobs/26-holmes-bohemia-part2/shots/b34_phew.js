// Raaju joliki raanu: I will not trouble the king, and the king relaxes.
import { KING, Wd, palace, say, show } from './holmes.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => palace(st), cam: [2.9, 9.4, 8.4], who: [['king', 0, 3.5, [[0, 'wide worried wavy PRAY +sweat'], [0.49, 'happy up grin shrug']], { z: 1.0, bob: .12 }]], items: [say('KING IS SAFE!', 0, 5.6, 0.51, '#1f9d4d')] });
}
