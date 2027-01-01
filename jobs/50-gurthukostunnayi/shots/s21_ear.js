// The friend's ear is pulled, and he is already sorry
import { Wd, cam2, flat, school, show, village } from './nst.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'noon', huts: false }); const sc = school(); sc.position.set(1.0, 0, -3); scene.add(sc);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.15, 2.6, 8.2], [.05, 2.0, 0], [0, 2.35, 7.2], [0, 1.9, 0]), who: [['master', -.05, 3.1, 'wide angry open PULL', { z: .5, bob: .03, f: 12 }], ['gopi', 1.02, 2.2, 'wide worried wavy m:tears', { z: .7, tilt: -.14, bob: .07, f: 12 }], ['raju', -1.02, 2.4, [[0, 'happy smug grin'], [0.83, 'dot up flat'], [1.18, 'dot worried frown']], { z: 1.1, bob: .02, f: 4 }]] });
}
