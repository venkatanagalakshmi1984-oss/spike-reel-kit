// Two wet strangers look at each other and laugh
import { Wd, cam2, flat, heart, puddle, rainFall, show, wetWorld } from './vj.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 420, [0, 1], 9); const P = [[-.9, 1.6, 1.7], [1, 1.5, 1.7]].map(p => puddle(scene, ...p));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.2, 2.3, 7.4], [0, 2.05, 0], [.1, 2.15, 6.4], [0, 1.95, 0]), who: [['ravi', -.88, 2.55, [[0, 'dot up flat'], [.45, 'wide up smile'], [1.05, 'happy up grin m:blush']], { z: 1.2, bob: .05, f: 9 }], ['malli', .92, 2.35, [[0, 'dot up flat'], [.55, 'wide up smile'], [.95, 'happy up grin m:blush']], { z: 1.2, bob: .05, f: 10 }]], items: [{ o: heart(.42), at: [0, 2.7, 1.2], pop: 1.25, bob: [.08, 6] }], f: t => { rn(t); P.forEach(p => p(t)); } });
}
