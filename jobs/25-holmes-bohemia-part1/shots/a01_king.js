// Oka desaaniki raaju: the king of a country, proud in his palace.
import { KING, Wd, palace, say, show } from './holmes.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => palace(st), cam: [2.9, 9.8, 9.0], who: [['king', 0, 3.7, 'dot smug smirk hips', { z: 1.0 }]], items: [say('A KING!', 0, 5.55, 0.30, '#ffd23c')] });
}
