// He gives her his blanket, and now he shivers twice as much
import { Wd, cam2, flat, rainFall, show, steam, wetWorld } from './vj.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); stage.hemi.color.set('#b8d8f4'); const rn = rainFall(scene, 300, [0, 0], 9); const s1 = steam(scene, 12, '#ffffff', .28);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, 2.3, 7.3], [0, 2.05, 0], [0, 2.2, 6.6], [0, 2.0, 0]), who: [['ravi', -.76, 2.55, [[0, 'dot up smile GIVE m:wrap'], [.7, 'happy up smile GIVE'], [1.3, 'dot up flat f:belly m:cold'], [1.8, 'shock worried wavy f:belly m:cold']], { z: 1.2, bob: .02, f: 8 }], ['malli', .78, 2.35, [[0, 'half worried wavy f:belly m:scarf+cold'], [.75, 'wide up open m:wrap+scarf'], [1.3, 'happy up grin m:wrap+scarf+blush']], { z: 1.2, bob: .03, f: 7 }]], f: (t, { A }) => { rn(t); if (t > 1.3) A[0].card.position.x = -.76 + Math.sin(t * 62) * .035; s1(t, t > 1.4 ? .7 : 0, -.3, 1.7, 1.0, .45, .1); } });
}
