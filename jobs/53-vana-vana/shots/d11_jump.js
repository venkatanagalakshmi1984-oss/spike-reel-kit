// Soaked through: both jump into the puddle
import { Wd, cam2, clamp01, puddle, rainFall, show, splash, wetWorld } from './dd.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 380, [0, 1], 9); const pd = puddle(scene, 0, 1.5, 3.8); const S = [0, 1, 2].map(() => splash(scene, 30, .07));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.2, 1.9, 7.8], [0, 1.95, 0], [.1, 1.8, 6.9], [0, 1.85, 0]), who: [['nanna', -.66, 2.65, [[0, 'happy up grin HANDR'], [.35, 'happy up open UP l:dance1'], [.95, 'happy up grin UP']], { z: 1.1, bob: .001 }], ['chinni', .62, 1.85, [[0, 'happy up grin HANDL m:tooth'], [.35, 'happy up open UP m:tooth'], [.95, 'happy up grin UP m:tooth']], { z: 1.25, bob: .001 }]], f: (t, { A }) => { rn(t); pd(t); const u = clamp01((t - .3) / .66), h = 1.5 * 4 * u * (1 - u); A[0].card.position.y = h * .85; A[1].card.position.y = h; S.forEach((s, i) => s(t, .97, [-.9 + i * .9, .15, 1.6], 1.7, .6)); } });
}
