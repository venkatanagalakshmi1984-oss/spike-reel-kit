// Daari sariggaa padindaa ledaa system choostundi: the system checks if the way is set right.
import { Wd, chkP, clamp01, flat, say, show } from './trn.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = chkP(2.9);
  return show(stage, dur, { set: ['flat', '#e6d9ff', '#8f6fe0'], cam: [3.0, 9.5, 8.3], items: [{ o: C, at: [0, 3.0, .5] }, say('IS THE WAY RIGHT?', 0, 5.7, 0.63, '#2f7fd0', { hide: 1.89 }), say('THE SYSTEM CHECKS', 0, 5.7, 1.93, '#8338ec')], f: t => C.userData.set(clamp01((t - 0.37) / 2.5)) });
}
