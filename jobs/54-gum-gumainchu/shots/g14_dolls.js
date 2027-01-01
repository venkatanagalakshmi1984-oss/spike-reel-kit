// The children set up a doll show, and a doll wedding
import { JIVE, Wd, cam2, dolls, hut, lanternP, show, village } from './gg.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'gold', g: 'mud', huts: false, d: { a: .3, n: 12 } }); const h = hut('#f0c890', 7, 4.6, 2); h.position.set(0, 0, -4.2); scene.add(h); const ds = dolls(); ds.position.set(0, 0, -.6); scene.add(ds); for (let i = 0; i < 5; i++) { const l = lanternP(.5, ['#ff8a3c', '#ffd23c', '#ff5d9a', '#3fc4a0', '#8f7aff'][i]); l.position.set((i - 2) * 1.05, 4.3, .2); scene.add(l); }
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.3, 2.9, 9.2], [0, 2.1, 0], [-.05, 2.6, 8.2], [0, 1.95, 0]), who: [['groom', -.5, 1.25, JIVE('happy up smile m:pagdi+mala', dur, 30.03, 'OPEN', 'f:pray'), { z: -.3, y: .68, bob: .06, f: 11 }], ['bride', .5, 1.15, JIVE('happy up smile m:basik+mala', dur, 30.03, 'f:pray', 'OPEN', 1), { z: -.3, y: .68, bob: .06, f: 11 }], ['sita', -1.35, 1.9, 'happy up grin UP', { z: 1.1, bob: .1, f: 11 }], ['raju', 1.35, 1.95, 'happy up grin point', { z: 1.1, bob: .1, f: 11 }]], f: t => 0 });
}
