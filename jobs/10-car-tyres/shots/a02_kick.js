// Kopangaa tannaadu: he kicks the flat tyre; it hurts his foot more.
import { HOLD, Wd, boom, flat, road, show, tyreGuy } from './tyre.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.8, 9.6, 9], who: [['mama', -1.1, 2.9, [[0, 'wide angry shout HOLD'], [0.77, 'shock worried shout UP +sweat']], { bob: .14, f: 14, mv: [[0.37, 0.62, -.75], [0.67, 0.97, -1.15]] }]], items: [{ o: tyreGuy(2.7, 'flat', 'shout'), at: [.9, 1.75, 1], jit: .02 }, { o: boom('DHAP!', 1.7), at: [.1, 3.3, 1.8], pop: 0.59, hide: 1.17 }], shake: [[0.59, .08]] });
}
