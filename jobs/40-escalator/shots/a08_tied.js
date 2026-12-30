// Metlannee aa golusuke katti untaayi: all the steps are tied to that chain.
import { Wd, chainP, flat, say, show } from './esc.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = chainP(3.7, { steps: true, eq: true });
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.4, 8.1], items: [{ o: C, at: [0, 3.3, .5] }, say('STEPS TIED TO THE CHAIN', 0, 5.65, 0.13, '#e01b1b')], f: t => C.userData.set((t - -0.07) * .2) });
}
