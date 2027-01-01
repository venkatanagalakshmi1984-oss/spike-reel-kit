// Both under the leaf, shy
import { Wd, cam2, h1, heart, leafP, puddle, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 380, [0, 0], 9); const P = [[-1.1, 2.3, 1.5], [1.1, 2.2, 1.6]].map(p => puddle(scene, ...p)); const sp = [0, 1, 2].map(() => splash(scene, 7, .035));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.4, 6.9], [0, 2.25, 0], [0, 2.35, 5.9], [0, 2.2, 0]), who: [['ravi', -.62, 2.6, [[0, 'dot up smile BROL'], [1.1, 'dot smug smirk BROL m:blush'], [1.8, 'happy up grin BROL m:blush']], { z: 1.1, bob: .03, f: 6 }], ['malli', .66, 2.4, [[0, 'happy up smile'], [.8, 'dot up smile m:blush'], [1.5, 'happy up grin m:blush']], { z: 1.15, bob: .03, f: 6 }]], items: [{ o: leafP(3.0), at: [.05, 3.28, 1.3], sway: [.035, 5] }, { o: heart(.36), at: [.02, 2.55, 1.35], pop: 1.2, bob: [.07, 6] }], f: t => { rn(t); P.forEach(p => p(t)); sp.forEach((s, i) => { const q = .5, k = Math.floor((t + i * .17) / q); s(t, k * q - i * .17, [(h1(k * 3 + i) - .5) * 2.2, 3.5, 1.4], .5, .4); }); } });
}
