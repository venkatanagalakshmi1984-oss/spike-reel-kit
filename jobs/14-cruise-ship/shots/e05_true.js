// Nijame kadaa: Baabai agrees and thinks.
import { Wd, flat, say, show } from './cruise.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [2.9, 9.2, 8.6], who: [['babai', 0, 3.2, 'dot up tache THINK']], items: [say('GOOD QUESTION', 0, 5.5, 0.20)] });
}
