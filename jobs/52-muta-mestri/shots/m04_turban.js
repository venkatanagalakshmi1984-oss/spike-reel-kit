// Oho! The foreman ties his turban and winks
import { BT2, Wd, cam2, market, show } from './mk.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, {});
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, 2.5, 5.6], [0, 2.4, 0], [-.05, 2.45, 4.6], [0, 2.4, 0]), who: [['mestri', 0, 3.1, [[0, 'dot smug smirk LIFT'], [BT2, 'happy smug grin LIFT1'], [BT2 * 1.6, 'half smug grin LIFT1']], { z: .8, bob: .06, f: 5.25 }]], f: (t, { A }) => { A[0].a.tilt = Math.sin(t / BT2 * Math.PI) * .06 || .0001; } });
}
