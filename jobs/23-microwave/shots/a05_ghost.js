// Lopala deyyam vanta chestondaa: is a ghost cooking inside.
import { Wd, chefH, ghost, ovenS, say, show } from './micro.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => ovenS(st), cam: [3.0, 9.6, 8.6], items: [{ o: ghost(2.2), at: [0, 3.2, .5], bob: [.15, 5], sway: [.08, 5] }, { o: chefH(1.3), at: [0, 4.75, .8], bob: [.15, 5] }, say('A GHOST CHEF?', 0, 5.85, 0.67, '#8338ec')] });
}
