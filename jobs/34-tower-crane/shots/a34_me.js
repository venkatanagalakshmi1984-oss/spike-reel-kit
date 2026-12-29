// Nannu nene ettukuntaa: I will lift myself.
import { Wd, flat, say, show } from './crane.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [2.9, 9.4, 8.2], who: [['tata', 0, 3.2, 'happy smug - UP', { z: 1.0, bob: .16 }]], items: [say('I LIFT MYSELF!', 0, 5.6, 0.37, '#e01b1b')], shake: [0.42] });
}
