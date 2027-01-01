// Next day: the leg in plaster, and his friend laughing
import { Wd, cam2, cot, flat, hut, show, sitY, village } from './nst.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'noon', trees: false }); const h = hut('#e3bd88', 5.4, 3.1, 3); h.position.set(.3, 0, -3.6); scene.add(h); const ct = cot(3.7, 1.4); ct.position.set(-.1, 0, .2); scene.add(ct);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 3.0, 7.8], [0, 1.9, 0], [0, 2.7, 6.7], [.05, 1.75, 0]), who: [['raju', -.55, 2.6, [[0, 'half worried frown l:cast'], [0.93, 'half angry flat l:cast']], { z: .35, y: sitY(2.6, .9, 388), bob: .01, f: 3 }], ['gopi', 1.1, 2.45, [[0, 'happy up grin point'], [0.53, 'happy up shout f:belly']], { z: -.75, bob: .14, f: 13 }], ['ammaS', -1.35, 3.1, 'half worried frown hips', { z: -1.4, bob: .012, f: 3 }]] });
}
