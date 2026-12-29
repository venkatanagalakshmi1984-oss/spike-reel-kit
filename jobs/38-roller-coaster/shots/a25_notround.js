// Inko rahasyam, aa ringu poorti gundrangaa undadu: another secret, the ring is not a perfect circle.
import { Wd, loopPts, parkS, redX, say, show, trackG } from './coaster.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(loopPts(1.3, .02), { cw: .6 }); G.userData.set(.6);
  return show(stage, dur, { set: st => parkS(st), cam: [3.0, 9.8, 8.7], items: [{ o: G, at: [0, 2.2, .4] }, { o: redX(1.9), at: [0, 3.5, 1.0], pop: 3.17 }, say('ONE MORE SECRET', 0, 5.95, 0.23, '#8338ec', { hide: 1.33 }), say('NOT A PERFECT CIRCLE', 0, 5.95, 1.38, '#e01b1b')], f: t => G.userData.set(1.2 + t * 3.6), shake: [3.23] });
}
