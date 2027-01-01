// She laughs, he is covered in mud
import { Wd, cam2, flat, puddle, rainFall, show, wetWorld } from './vj.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 360, [0, 1], 9); const pd = puddle(scene, -.7, 1.6, 2.2, '#b08a5a');
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, 2.3, 6.9], [0, 2.1, 0], [0, 2.2, 5.9], [0, 2.05, 0]), who: [['ravi', -.72, 2.6, [[0, 'dot flat flat m:mud'], [.55, 'half flat flat m:mud'], [1.0, 'dot flat flat m:mud'], [1.5, 'happy up grin m:mud']], { z: 1.2, bob: .012, f: 4 }], ['malli', .78, 2.4, [[0, 'happy up grin point'], [.5, 'happy up open f:belly'], [1.1, 'happy up grin f:belly'], [1.6, 'happy up open f:belly']], { z: 1.1, bob: .13, f: 14 }]], f: t => { rn(t); pd(t); } });
}
