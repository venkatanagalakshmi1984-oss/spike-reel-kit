// The big Bhogi bonfire: everybody warms their hands
import { Wd, bonfire, cam2, clouds, flat, moon, show, village } from './gg.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'moon', g: 'mud', clouds: false, d: { c: '255,150,60', a: .26, n: 10 } }); const fr = bonfire(scene, 0, .2, .84);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.4, 3.0, 10.4], [0, 2.3, 0], [.2, 2.6, 9.2], [0, 2.1, 0]), who: [['ravi', -1.28, 2.5, 'happy up grin WARM m:shawl2', { z: 1.0, bob: .05, f: 11 }], ['malli', 1.28, 2.3, 'happy up grin WARML m:shawl', { z: 1.0, bob: .05, f: 11 }], ['tataD', -1.95, 2.6, 'happy up flat WARM', { z: -1.6, bob: .04, f: 11 }], ['ammaS', 2.0, 2.6, 'happy up smile', { z: -1.6, bob: .04, f: 11 }]], f: t => fr(t) });
}
