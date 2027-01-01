// The rain stops and a rainbow grows over the village
import { Wd, birds, cam2, clamp01, flat, h1, imp, puddle, rainbow, show, village } from './vj.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'after', g: 'grass', d: { a: .25, n: 14 } }); const rb = rainbow(15, .8); rb.position.set(0, 4, -27); scene.add(rb); const P = [[-1.6, 2.6, 2.2], [1.7, 3.6, 2]].map(p => puddle(scene, ...p)); const bd = birds(scene, 5); const dr = Array.from({ length: 10 }, (_, i) => { const o = imp(.22, 'happy', 'none'); scene.add(o); return o; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.5, 9.6], [0, 3.4, 0], [0, 2.1, 8.2], [0, 3.6, 0], 50), who: [['ravi', -.85, 2.45, [[0, 'dot up flat'], [.7, 'wide up open'], [1.5, 'happy up grin UP']], { z: 1.3, bob: .06, f: 8 }], ['malli', .85, 2.3, [[0, 'dot up flat'], [.8, 'wide up open'], [1.6, 'happy up grin UP']], { z: 1.3, bob: .06, f: 9 }]], f: t => { rb.userData.grow(Wd.ease(clamp01((t - .35) / 1.9))); P.forEach(p => p(0)); bd(t, -6, 10, -18); dr.forEach((o, i) => { o.visible = t < 1; o.position.set((h1(i) - .5) * 5, 5.5 * h1(i + 5) + 2 - t * 5, .6); }); } });
}
