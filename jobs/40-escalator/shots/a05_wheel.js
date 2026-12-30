// Ante idi metla giraka: so this is a pulley of steps.
import { Wd, flat, say, show, wheelS } from './esc.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const W2 = wheelS(3.4);
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.2], items: [{ o: W2, at: [0, 3.55, .5] }, say('A WHEEL OF STEPS!', 0, 5.75, 0.77, '#e01b1b')], shake: [1.23], f: t => W2.userData.set((t - -0.07) * .14) });
}
