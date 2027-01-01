// The village children jump into the puddles
import { BEAT, Wd, cam2, puddle, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 360, [0, 1], 9); const X = [-.98, 0, .98], P = X.map((x, i) => puddle(scene, x, 1.4 + (i % 2) * .3, 1.5)), S = X.map(() => splash(scene, 22, .06));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.2, 2.3, 8.6], [0, 1.9, 0], [.1, 2.0, 7.8], [0, 1.75, 0]), who: [['raju', X[0], 2.1, 'happy up grin UP', { z: 1.3, bob: .001 }], ['sita', X[1], 1.95, 'happy up grin UP', { z: 1.6, bob: .001 }], ['gopi', X[2], 2.05, 'happy up open UP', { z: 1.3, bob: .001 }]], f: (t, { A }) => { rn(t); P.forEach(p => p(t)); const per = BEAT * 2; A.forEach((a, i) => { const q = t / per + i / 3, k = Math.floor(q), u = q - k; a.card.position.y = .9 * 4 * u * (1 - u); a.a.tilt = Math.sin(u * 6.28) * .1 || .0001; S[i](t, (k - i / 3) * per, [X[i], .1, 1.6 + (i % 2) * .3], 1.1, .5); }); } });
}
