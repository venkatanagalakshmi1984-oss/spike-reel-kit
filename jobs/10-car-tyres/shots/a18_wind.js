// Oka machine ee poralanni okadaani meeda okati chudutundi: the machine spins and each layer lands on the drum.
import { Wd, clamp01, factory, mug, say, show, winder } from './tyre.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [3.3, 10, 8.8], items: [{ o: winder(3.6), at: [0, 0, 0] }, { o: mug('happy', 1.0), at: [1.65, 2.6, .5] }, say('LAYER ON LAYER', 0, 6.2, 1.58, '#ffd23c')], f: (t, { I }) => I[0].u.lay(clamp01(t / (dur - .5)), t) });
}
