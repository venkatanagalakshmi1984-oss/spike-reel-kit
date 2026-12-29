// Kaani aayana palla settu inkaa paine tirugutondi: but his set of teeth is still going round up there.
import { Wd, loopPts, parkS, say, show, teethP, trackG } from './coaster.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(loopPts(), { obj: teethP(1.0), cw: .7, lift: .42 }), a = G.userData.find(-.7);
  return show(stage, dur, { set: st => parkS(st), cam: [2.9, 9.7, 8.6], items: [{ o: G, at: [0, 2.2, .4] }, say('BUT HIS TEETH...', 0, 5.95, 0.43, '#2f7fd0', { hide: 1.48 }), say('STILL GOING ROUND!', 0, 5.95, 1.51, '#e01b1b')], f: t => G.userData.set(a + .2 + (t * 3.4) % 7.4) });
}
