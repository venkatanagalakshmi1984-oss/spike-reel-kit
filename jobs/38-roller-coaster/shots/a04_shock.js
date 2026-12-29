// Inko shock: another shock.
import { Wd, boom, flat, show } from './coaster.js';
export async function build({ dur = 1.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd23c', '#ff7a1a'], cam: [3.0, 9.0, 8.2], items: [{ o: boom('SHOCK!', 3.2), at: [0, 3.3, .5], pop: 0.27, jit: .02 }], shake: [0.52] });
}
