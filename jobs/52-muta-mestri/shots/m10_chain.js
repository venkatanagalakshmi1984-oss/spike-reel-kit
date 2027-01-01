// Oho! The crew throws the sacks along the line
import { BT2, GROOVE, Wd, cam2, lorry, market, sackP, show } from './mk.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, {}); const lr = lorry(); lr.position.set(3.4, 0, -2.2); lr.scale.setScalar(.95); scene.add(lr); const X = [-1.35, 0, 1.35]; const Sk = [0, 1, 2].map(() => { const s = sackP(.95); scene.add(s); return s; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.5, 2.5, 8.9], [0, 2.0, 0], [.5, 2.3, 8.2], [.1, 1.95, 0]), who: X.map((x, i) => [['c1', 'c2', 'c3'][i], x, 2.4, GROOVE('happy up grin', dur, 15.55, 'D1 l:dance1', 'CATCH l:dance2', i), { z: 1.0, bob: .05, f: 10.5 }]), f: t => { const per = BT2, q = (t + 15.55) / per; Sk.forEach((s, i) => { const v = (q + i) % 3, k = Math.floor(v), u = v - k, a = -2.7 + k * 1.35 + (k === 0 ? 0 : 0), x0 = a, x1 = a + 1.35; s.position.set(x0 + (x1 - x0) * u + .7, 1.7 + Math.sin(u * Math.PI) * 1.5, 1.3); s.rotation.z = -u * 2.2; }); } });
}
