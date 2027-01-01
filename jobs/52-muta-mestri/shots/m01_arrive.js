// The foreman arrives in the vegetable market with a huge basket on his head
import { BT2, GROOVE, Wd, basket, bt, cam2, market, show, veg, vy } from './mk.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, {}); const V = [['tomato', -1.75, -.6, 1.0], ['brinjal', 1.8, -.7, 1.05], ['carrot', -2.3, -1.9, 1.0], ['onion', 2.4, -2, 1.0]].map(([k, x, z, w]) => { const v = veg(k, w, 'happy', 'up'); v.position.set(x, vy(w), z); scene.add(v); return v; }); const bk = basket(2.0); scene.add(bk);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.4, 5.2, 12], [0, 3.0, 0], [0, 2.6, 7.6], [0, 2.35, 0]), who: [['mestri', 0, 2.75, GROOVE('happy up grin', dur, 0, 'LIFT l:dance1', 'LIFT l:dance2'), { z: 1.2, bob: .001 }]], f: (t, { A }) => { const [k, u] = bt(t, 0), h = Math.sin(u * Math.PI) * .16; A[0].card.position.y = h; A[0].a.tilt = (k % 2 ? .05 : -.05); bk.position.set((k % 2 ? -.11 : .11), 2.98 + h, 1.3); bk.rotation.z = (k % 2 ? .05 : -.05); V.forEach((v, i) => { v.position.y = vy([1.0, 1.05, 1.0, 1.0][i]) + Math.abs(Math.sin((t / BT2 + i * .25) * Math.PI)) * .28; }); } });
}
