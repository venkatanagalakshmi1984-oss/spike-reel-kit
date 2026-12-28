// Mottam avvadaaniki sumaaru moodu nelalu: about three months to finish.
import { Wd, calP, flat, say, show } from './burjw.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.5], items: [...[1, 2, 3].map((n, i) => ({ o: calP(1.5, 'MONTH', String(n)), at: [[-.85, .85, 0][i], [4.2, 4.2, 2.7][i], .5 + i * .05], pop: 0.53 + i * .5, rot: [.06, -.06, 0][i] })), say('ABOUT 3 MONTHS!', 0, 5.75, 1.74, '#e01b1b')], shake: [1.78] });
}
