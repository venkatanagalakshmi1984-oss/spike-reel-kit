// Oho! A tower of baskets on one finger
import { BT2, Wd, basket, cam2, market, show, veg } from './mk.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, {}); const B = [0, 1, 2, 3].map(i => { const b = basket(1.5 - i * .16); scene.add(b); return b; }); const ct = veg('tomato', .7, 'shout', 'up'); scene.add(ct);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 1.6, 7.6], [0, 2.9, 0], [-.1, 1.5, 7.0], [0, 3.1, 0], 52), who: [['mestri', 0, 2.5, [[0, 'dot smug smirk LIFT1'], [BT2, 'happy smug grin LIFT1']], { z: .9, bob: .05, f: 5.25 }]], f: (t, { A }) => { const c = A[0].card.position, w = Math.sin(t * 5); B.forEach((b, i) => { b.position.set(.26 + w * .07 * (i + 1) * (i + 1) * .5, c.y + 2.72 + i * .74, 1.1 + i * .01); b.rotation.z = -w * .03 * (i + 1); }); ct.position.set(.26 + w * .62, c.y + 5.62, 1.2); ct.rotation.z = -w * .25; } });
}
