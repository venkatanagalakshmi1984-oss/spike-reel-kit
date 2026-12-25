// Mundu oka pedda mixer: a giant blue mixer with a hungry face starts to turn.
import { Wd, factory, hopper, say, show } from './tyre.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [3.2, 10.6, 9.2], items: [{ o: hopper(4.0), at: [0, 3.1, 0], pop: 0.07, sway: [.02, 22] }, say('BIG MIXER', 0, 6.15, 0.57, '#ffd23c')], who: [['mama', -1.55, 1.7, 'shock up open shrug', { z: 2.6 }]], f: (t, { I }) => I[0].u.spin(t) });
}
