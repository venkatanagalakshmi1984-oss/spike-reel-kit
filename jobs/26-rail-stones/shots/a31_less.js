// Vanuku taggutundata: he hears that the shaking gets less.
import { Wd, homeS, say, show } from './rail.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.5], who: [['tata', 0, 3.2, 'happy smug - ONE', { z: 1.1, jit: .014 }]], items: [say('LESS SHAKING, THEY SAY!', 0, 5.6, 0.08, '#1f9d4d')] });
}
