// Ventane building mottam vaana padutundi: it rains in the whole building; all heads open; everyone screams.
import { HOLD, ROOF, Wd, head, office, say, show, spray2 } from './sprink.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage); const H = [-1.2, 0, 1.2].map(x => { const h = head(.75, { broken: true }); h.position.set(x, ROOF + .1, .3); scene.add(h); return spray2(scene, 90); });
  return show(stage, dur, { set: 'none', cam: [3.3, 9.8, 9], who: [['guy', -1.2, 2.4, 'shades worried open UP', { bob: .14, f: 14 }], ['lady', 0, 2.4, 'shock worried shout HOLD', { bob: .14, f: 15 }], ['boss', 1.2, 2.5, 'shock worried shout UP', { bob: .14, f: 13 }]], items: [say('FULL RAIN!', 0, 4.6, 1.22, '#2f7fd0')], shake: [0.10], f: t => H.forEach((s, i) => s(t + i, 1, (i - 1) * 1.2, ROOF - 1.1, .5, 1.1, 5.2)) });
}
