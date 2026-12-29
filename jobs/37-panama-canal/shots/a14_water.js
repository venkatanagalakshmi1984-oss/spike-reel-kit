// Pai nunchi neellu vadulutaaru: water is let in from above.
import { Wd, arrow2, clamp01, jetW, lockG, say, show, skyS } from './canal.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = lockG({ mood: 'happy' });
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: G, at: [0, 2.0, .3] }, { o: jetW(.4, 1.5), at: [.85, 3.6, .9], pop: 0.73, jit: .02 }, { o: arrow2(.8, '#2f7fd0'), at: [1.3, 4.7, 1.0], rot: Math.PI, pop: 0.63, bob: [.08, 9] }, say('WATER COMES IN', 0, 5.75, 0.53, '#2f7fd0')], f: t => G.userData.set(.3 * clamp01((t - 0.83) / 1.2), 0, 0, -.15, t) });
}
