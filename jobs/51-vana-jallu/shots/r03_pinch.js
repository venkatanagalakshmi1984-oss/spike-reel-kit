// The naughty drops pinch her cheeks
import { Wd, cam2, imp, rainFall, show, wetWorld } from './vj.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 260, [0, 1], 8);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.5, 7.6], [0, 2.4, 0], [0, 2.4, 6.9], [0, 2.35, 0]), who: [['malli', 0, 3.0, [[0, 'wide worried open m:blush'], [1.03, 'shock worried wavy m:blush']], { z: .5, bob: .04, f: 15 }]], items: [{ o: imp(.66, 'smug', 'pinch', 1), at: [-1.5, 2.45, .9], mv: [[0, .35, [-.98, 2.3, .9], 'out']], jit: .025, bob: [.05, 9] }, { o: imp(.66, 'smug', 'pinch', -1), at: [1.5, 2.45, .9], mv: [[.1, .45, [.98, 2.3, .9], 'out']], jit: .025, bob: [.05, 10] }, { o: imp(.5, 'happy', 'none'), at: [0, 4.8, .7], mv: [[.55, .95, [.05, 3.62, .7], 'in']], bob: [.05, 12] }], f: t => rn(t) });
}
