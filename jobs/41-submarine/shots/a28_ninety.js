// Sumaaru tombhai rojula tindi teesukeltaaru: they take food for about ninety days.
import { Wd, drivS, say, show, stackF } from './sub.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => drivS(st), cam: [3.0, 9.5, 8.3], items: [{ o: stackF(3.3), at: [0, 3.35, .7], pop: 0.17 }, say('FOOD FOR ABOUT 90 DAYS', 0, 5.7, 0.57, '#2f7fd0')] });
}
