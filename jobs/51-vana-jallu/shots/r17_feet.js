// Close: feet stamp in the water, drops jump up
import { BEAT, STEP, Wd, cam2, h1, imp, puddle, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 260, [0, 1], 7); const pd = puddle(scene, 0, 1.3, 4.6); const S = [0, 1, 2].map(() => splash(scene, 30, .07)); const I = [-.5, .05, .6].map((x, i) => { const o = imp(.27, ['happy', 'shout', 'happy'][i], 'none'); scene.add(o); return o; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, .8, 4.45], [0, .52, 0], [0, .74, 4.15], [0, .5, 0]), who: [['ravi', -.5, 3.0, STEP('happy up grin', dur, 37.62), { z: .9, bob: .001 }], ['malli', .52, 2.8, STEP('happy up grin', dur, 37.62, 'D1', 'D2', 1), { z: .9, bob: .001 }]], f: (t, { A }) => { rn(t); pd(t); const q = (t + 37.62) / BEAT, k = Math.floor(q), u = q - k; A.forEach((a, i) => { a.card.position.y = Math.sin(u * Math.PI) * .22; a.a.tilt = ((k + i) % 2 ? .07 : -.07); }); S.forEach((s, i) => s(t, k * BEAT - 37.62, [-1 + i, .1, 1.5], 1.0, .42)); I.forEach((o, i) => { o.position.set([-.62, .04, .66][i], .2 + .75 * 4 * u * (1 - u) * (.7 + .3 * h1(i + k)), 1.5); o.rotation.z = (u - .5) * (i - 1) * 1.4; }); } });
}
