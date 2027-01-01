// Rain over the whole village, both run for shelter
import { RUN, Wd, bigTree, cam2, fields, hut, puddle, rainFall, show, wetWorld } from './vj.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 420, [0, 3], 12); fields(scene, -24, 3); const P = [[-1.6, 2.6, 2.4], [1.9, 5, 2], [.2, 8, 2.6], [-2.4, 7.4, 1.6]].map(p => puddle(scene, ...p)); const bt = bigTree(.9, '#4f9a3a'); bt.position.set(3.1, 0, -2.6); scene.add(bt); const hy = hut('#e3bd88', 3.6, 2.1, 3); hy.position.set(-3.2, 0, -2.2); hy.rotation.y = .3; scene.add(hy);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 6.6, 15], [0, 2.2, 0], [0, 4.4, 11], [0, 2.1, 0]), who: [['malli', 1.9, 2.3, 'wide up open CATCH', { z: 1.2, mv: [[0, dur, -1.15]], bob: .2, f: 12 }], ['ravi', -2.3, 2.45, RUN('wide up open RUN', dur), { z: .4, mv: [[0, dur, 1.5]], bob: .2, f: 12 }]], f: t => { rn(t); P.forEach(p => p(t)); } });
}
