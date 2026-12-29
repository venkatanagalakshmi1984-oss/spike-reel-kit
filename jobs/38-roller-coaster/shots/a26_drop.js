// Neeti bottu aakaaram: the shape of a water drop.
import { Wd, dropB, loopPts, parkS, say, show, trackG } from './coaster.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(loopPts(1.25, .5), { cw: .6 });
  return show(stage, dur, { set: st => parkS(st), cam: [3.0, 9.6, 8.6], items: [{ o: G, at: [0, 2.2, .4] }, { o: dropB(1.05), at: [0, 3.65, .3], pop: 0.27 }, say('A WATER-DROP SHAPE!', 0, 5.95, 0.09, '#1f9d4d')], f: t => G.userData.set(1.6 + t * 3.0) });
}
