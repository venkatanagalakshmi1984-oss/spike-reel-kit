// Pada, tarvaata mettu: go, next step.
import { Wd, arrow2, clamp01, lockG, say, show, skyS } from './canal.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = lockG({ mood: 'happy' });
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: G, at: [0, 2.0, .3] }, { o: arrow2(1.4, '#e01b1b'), at: [.1, 2.8, 1.0], pop: 0.17, bob: [.08, 8] }, say('GO! NEXT STEP!', 0, 5.8, 0.17, '#e01b1b')], f: t => G.userData.set(1, 0, 1, 2.4 * Wd.ease(clamp01((t - 0.07) / 1.5)), t) });
}
