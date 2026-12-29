// Vegangaa gundrangaa tirigite: if you go round fast.
import { Wd, loopPts, parkS, say, show, trackG } from './coaster.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(loopPts(), { cw: .72 }), a = G.userData.find(-.7);
  return show(stage, dur, { set: st => parkS(st), cam: [3.0, 9.6, 8.5], items: [{ o: G, at: [0, 2.2, .4] }, say('FAST, IN A CIRCLE', 0, 5.85, 0.09, '#2f7fd0')], f: t => G.userData.set(a - .3 + t * 5.6) });
}
