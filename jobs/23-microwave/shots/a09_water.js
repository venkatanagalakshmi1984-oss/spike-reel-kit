// Mana tindilo neellu untaayi kadaa: there is water in our food.
import { Wd, drop, ovenS, pop, samosa, say, show } from './micro.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => ovenS(st), cam: [3.0, 9.6, 8.6], items: [{ o: samosa(2.7, 'happy'), at: [0, 3.0, .4] }, ...[[-.85, 4.35], [.9, 4.4], [0, 4.6]].map(([x, y], i) => ({ o: drop(.75, 'happy'), at: [x, y, .9], pop: 0.85 + i * .15, hop: [.08, 9] })), say('WATER IN FOOD', 0, 5.75, 0.85, '#2f7fd0')] });
}
