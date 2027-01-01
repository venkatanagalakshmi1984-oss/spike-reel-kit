// He opens an umbrella for her
import { Wd, brolly, cam2, clamp01, puddle, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 380, [0, 0], 9); const br = brolly(2.9); scene.add(br); const S = splash(scene, 26, .05); const pd = puddle(scene, 0, 1.9, 2.8);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, 2.5, 7.6], [0, 2.3, 0], [0, 2.45, 6.5], [0, 2.3, 0]), who: [['ravi', -.78, 2.55, [[0, 'dot smug smirk BROL'], [.6, 'happy up grin BROL'], [1.5, 'dot up smile BROL m:blush']], { z: 1.1, bob: .03, f: 6 }], ['malli', .72, 2.35, [[0, 'dot up smile'], [.55, 'wide up open'], [1.1, 'happy up grin m:blush']], { z: 1.15, mv: [[1.0, 1.7, .42]], bob: .04, f: 7 }]], f: t => { rn(t); pd(t); const k = clamp01((t - .35) / .22), e = k < 1 ? k : 1 + .12 * Math.exp(-(t - .57) * 7) * Math.sin((t - .57) * 26); br.position.set(-.36, 2.02, 1.25); br.scale.set(.14 + .86 * e, 1, 1); br.rotation.z = -.1 + Math.sin(t * 4) * .02; S(t, .55, [0, 3.7, 1.4], 1.5, .6); } });
}
