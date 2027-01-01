// Cold wind: both shiver, white breath
import { Wd, cam2, gust, rainFall, show, steam, wetWorld } from './vj.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); stage.hemi.color.set('#b8d8f4'); const rn = rainFall(scene, 300, [0, 0], 9); const s1 = steam(scene, 10, '#ffffff', .26), s2 = steam(scene, 10, '#ffffff', .26);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.3, 7.3], [0, 2.05, 0], [0, 2.2, 6.6], [0, 2.0, 0]), who: [['ravi', -.76, 2.55, [[0, 'half worried wavy f:belly m:cold'], [1.4, 'shock worried wavy f:belly m:cold'], [2.0, 'half worried wavy f:belly m:cold']], { z: 1.2, jit: .022, bob: .02, f: 20 }], ['malli', .78, 2.35, [[0, 'half worried wavy f:belly m:scarf+cold'], [1.5, 'wide worried wavy f:belly m:scarf+cold']], { z: 1.2, jit: .02, bob: .02, f: 22 }]], items: [{ o: gust(1.8), at: [-3.2, 3.5, .6], mv: [[.2, 1.5, [3.2, 3.6, .6], 'lin']] }, { o: gust(1.5), at: [-3.4, 1.0, 1.7], mv: [[1.2, 2.5, [3.3, 1.1, 1.7], 'lin']] }], f: t => { rn(t); const k = t % .9 < .5 ? .8 : .15; s1(t, k * .8, -.3, 1.7, 1.0, .45, .1); s2(t + .4, k * .8, .36, 1.56, 1.0, .45, .1); } });
}
