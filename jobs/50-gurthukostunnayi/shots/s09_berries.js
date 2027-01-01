// Jujubes: both boys want the same last fruit
import { Wd, berry, bigTree, bunch, cam2, flat, glow, line2, show, village } from './nst.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, {}); const tr = bigTree(.78, '#7d9f3e', .36); tr.position.set(0, 0, -1.7); scene.add(tr); const B = [[-1.3, 4.1], [-.62, 4.75], [.8, 4.5], [1.35, 4.0], [-.2, 5], [.35, 4.9], [-1.5, 4.9], [1.5, 4.8]].map(([x, y]) => ({ o: berry(.3), at: [x, y, .5], sway: [.14, 3] }));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.1, 8.4], [0, 3.3, 0], [0, 2.3, 7.0], [0, 2.7, 0]), who: [['raju', -.95, 2.4, [[0, 'wide up open UP'], [1.12, 'dot angry flat hips']], { z: 1.3, bob: .08, f: 9 }], ['gopi', .95, 2.35, [[0, 'wide up open UP'], [1.27, 'dot angry flat hips']], { z: 1.3, bob: .08, f: 10 }]], items: [...B, { o: line2(.05, .95), at: [0, 3.62, .6] }, { o: bunch(.78), at: [0, 3.25, .7], sway: [.16, 4], pulse: [.05, 9] }, { o: glow(1.5, '255,220,120', .6), at: [0, 3.3, .6] }] });
}
