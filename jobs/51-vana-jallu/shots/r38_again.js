// The drop lands on her nose again, back to the first picture
import { Wd, cam2, clamp01, flat, imp, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, { huts: true }); const d = imp(.5, 'happy', 'none'); scene.add(d); const sp = splash(scene, 22, .05); const T = .62;
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.65, 5.0], [0, 2.5, 0], [.1, 2.9, 5.9], [0, 2.75, 0]), who: [['malli', 0, 3.3, [[0, 'dot up smile'], [T, 'shock up open'], [T + .3, 'happy up grin m:blush'], [1.4, 'dot up flat']], { z: .6, bob: .012, f: 4 }]], f: t => { const u = clamp01(t / T); d.visible = t < T; d.position.set(0, 4.8 - 2.05 * u * u, .9); sp(t, T, [0, 2.62, .95], .8, .6); } });
}
