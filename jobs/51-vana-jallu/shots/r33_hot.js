// Too hot! His face turns red, she laughs
import { Wd, bajji, cam2, flat, rainFall, show, stall, steam, wetWorld } from './vj.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, { huts: false }); const rn = rainFall(scene, 260, [0, -5], 9); const g = stall(scene, 0, 3.95, 3.3); g.position.z = -2.2; const s1 = steam(scene, 12, '#ffffff', .4), s2 = steam(scene, 12, '#ffffff', .4);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.4, 6.8], [0, 2.15, 0], [-.1, 2.3, 5.8], [-.05, 2.1, 0]), who: [['ravi', -.76, 2.6, [[0, 'happy up smile f:mouth'], [.7, 'dot up flat'], [1.05, 'wide worried wavy m:hot'], [1.45, 'shock worried open UP m:hot']], { z: 1.2, bob: .03, f: 9 }], ['malli', .8, 2.4, [[0, 'happy up smile f:mouth'], [1.0, 'dot up flat f:mouth'], [1.5, 'happy up open f:belly'], [2.1, 'happy up grin f:belly']], { z: 1.2, bob: .06, f: 12 }]], items: [{ o: bajji(.5), at: [-.5, 1.78, 1.35], hide: .7, rot: .3 }, { o: bajji(.46), at: [1.02, 1.62, 1.35], hide: 1.5, rot: .3 }], shake: [[1.45, .05]], f: (t, { A }) => { rn(t); if (t > 1.05) A[0].card.position.x = -.76 + Math.sin(t * 55) * .02; const k = t > 1.4 ? .95 : 0; s1(t, k, -1.2, 2.0, 1.1, .9, .2); s2(t + .3, k, -.3, 2.0, 1.1, .9, .2); } });
}
