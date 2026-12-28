// Dongathanam leni rojulu: the no-theft board is stuck at zero with cobwebs.
import { Wd, board, man, move, orchard, show, web } from './people.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = board(); b.userData.set('0'); return show(stage, dur, { set: s => orchard(s), items: [{ o: b, at: [0, 0, -.4] }, { o: web(1.0), at: [-1.52, 4.92, .1] }, { o: man('amma', 1.55, 'sad down/chin'), at: [-1.35, 0, 1.3] }, { o: man('mama', 1.55, 'sad down/down'), at: [1.3, 0, 1.2] }], f: (m => t => { m(t); b.userData.lights(t, false); })(move(stage, dur, [-.8, 2.7, 9.4], [.2, 3.2, 8.9], [0, 3.1, 0], [0, 3.15, 0])) });
}
