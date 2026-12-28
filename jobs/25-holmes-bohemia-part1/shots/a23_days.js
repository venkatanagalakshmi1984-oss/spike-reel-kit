// Moodu rojule time: only three days are left.
import { HOLD, Wd, calP, flat, say, show } from './holmes.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [2.9, 9.4, 8.4], who: [['king', -1.05, 2.9, 'shock worried wavy HOLD +sweat', { z: 1.2, jit: .025 }]], items: [{ o: calP(1.85, '3'), at: [.72, 3.3, .7], pulse: [.05, 12] }, say('ONLY 3 DAYS!', 0, 5.5, 0.50, '#1c1612')], shake: [0.52] });
}
