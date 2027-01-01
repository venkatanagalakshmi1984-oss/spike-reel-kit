// Oho! The whole crew dances with baskets
import { GROOVE, Wd, basket, bt, cam2, market, show } from './mk.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, {}); const B = [0, 1, 2].map(() => { const b = basket(1.35); scene.add(b); return b; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.4, 2.5, 9.9], [0, 2.1, 0], [.2, 2.3, 9.1], [0, 2.0, 0]), who: [['c1', -1.25, 2.35, GROOVE('happy up grin', dur, 7.18, 'LIFT l:dance1', 'LIFT l:dance2'), { z: .7, bob: .001 }], ['mestri', 0, 2.65, GROOVE('happy up grin', dur, 7.18, 'D1 l:dance1', 'D2 l:dance2', 1), { z: 1.3, bob: .001 }], ['c2', 1.25, 2.35, GROOVE('happy up open', dur, 7.18, 'LIFT l:dance1', 'LIFT l:dance2'), { z: .7, bob: .001 }], ['c3', -2.1, 2.3, GROOVE('happy up grin', dur, 7.18, 'D1 l:dance1', 'D2 l:dance2'), { z: -.6, bob: .001 }], ['c1', 2.1, 2.3, GROOVE('happy up grin', dur, 7.18, 'D1 l:dance1', 'D2 l:dance2', 1), { z: -.6, bob: .001 }]], f: (t, { A }) => { const [k, u] = bt(t, 7.18), h = Math.sin(u * Math.PI) * .2; A.forEach((a, i) => { a.card.position.y = h; a.a.tilt = ((k + (i % 2)) % 2 ? .08 : -.08); }); [[0, -1.25], [1, 1.25]].forEach(([i, x]) => { const q = (i ? k : k) % 2 ? .08 : -.08; B[i].position.set(x - q * 2.2, 2.5 + h, .8); B[i].rotation.z = q; }); B[2].visible = false; } });
}
