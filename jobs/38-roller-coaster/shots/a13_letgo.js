// Paiki vellaaka golusu vadilestundi: at the top the chain lets go.
import { TOP, Wd, chainP, clamp01, hillPts, parkS, say, show, trackG } from './coaster.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(hillPts(), { cw: .72 }), a = G.userData.find(-1.05);
  return show(stage, dur, { set: st => parkS(st), cam: [3.0, 9.8, 8.5], items: [{ o: G, at: [.6, 2.1, .4] }, { o: chainP(1.7), at: [-1.15, 3.6, .8], rot: 1.2, mv: [[1.30, 2.00, [-1.4, 1.4, .8], 'in']] }, say('AT THE TOP...', 0, 5.95, 0.30, '#2f7fd0', { hide: 1.05 }), say('THE CHAIN LETS GO!', 0, 5.95, 1.10, '#e01b1b')], f: t => G.userData.set(a - .7 + .95 * clamp01(t / 1.5)) });
}
