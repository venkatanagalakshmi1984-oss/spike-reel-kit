// Mana kantiki kanipinchani aa velugu ni: a man with his arms out sees only black.
import { Wd, flat, say, show } from './cctv.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#1a2142', '#080a16', false], cam: [2.9, 9.8, 9], who: [['guy', 0, 3.1, 'wide worried wavy OPEN', { z: 1.3, bob: .05, f: 5 }]], items: [say('WE SEE: NOTHING', 0, 5.7, 0.70, '#4a4f57')] });
}
