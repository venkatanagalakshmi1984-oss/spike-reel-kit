// Kaani manushulu kinda padaru: but people do not fall.
import { Wd, bigCar, say, show, skyS } from './coaster.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.4, 8.3], items: [{ o: bigCar(3.2, [['guy', 'h', 1], ['pinni', 'h', 1]]), at: [0, 3.5, .5], rot: Math.PI, sway: [.05, 7], bob: [.05, 6] }, say('BUT NO ONE FALLS!', 0, 5.75, 0.35, '#1f9d4d')] });
}
