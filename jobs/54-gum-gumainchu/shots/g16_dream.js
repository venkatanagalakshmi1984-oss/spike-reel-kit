// He dreams of their own wedding, and forgets where he is
import { Wd, cam2, cir, cloudy, flat, pic, show, village } from './gg.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'gold', g: 'mud', d: { a: .3, n: 12 } }); const cl = cloudy('', 3.4); cl.position.set(.25, 4.15, .2); scene.add(cl); const sm = [0, 1].map(i => { const c = pic(100, 100, [.34, .2][i], g => cir(g, 50, 50, 38, '#ffffff', 10)); c.position.set([-.55, -.68][i], [2.75, 2.5][i], .6); scene.add(c); return c; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.9, 8.2], [.05, 2.75, 0], [.05, 2.8, 7.3], [.05, 2.75, 0]), who: [['ravi', -.85, 2.4, [[0, 'happy up smile THINK m:blush'], [1.5, 'happy up grin THINK m:blush']], { z: .9, bob: .03, f: 5.5 }], ['malli', .95, 2.2, [[0, 'dot up flat hips'], [1.15, 'dot up smile f:hold m:blush']], { z: 1.0, bob: .03, f: 5.5 }], ['groom', -.1, 1.55, 'happy up grin HUGR m:pagdi+mala', { z: .35, y: 3.5, bob: .04, f: 11 }], ['bride', .6, 1.45, 'happy up grin HUGL m:basik+mala', { z: .35, y: 3.5, bob: .04, f: 11 }]], f: t => 0 });
}
