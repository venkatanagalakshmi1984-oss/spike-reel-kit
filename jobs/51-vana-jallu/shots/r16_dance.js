// He and she join the dance
import { BEAT, STEP, Wd, cam2, puddle, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 360, [0, 1], 9); const P = [[-.9, 1.9, 1.9], [.9, 1.9, 1.9]].map(p => puddle(scene, ...p)), S = [0, 1].map(() => splash(scene, 16, .05));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 2.3, 8.1], [0, 2.0, 0], [-.1, 2.15, 7.4], [0, 1.9, 0]), who: [['ravi', -.82, 2.55, STEP('happy up grin', dur, 35.32), { z: 1.3, bob: .001 }], ['malli', .84, 2.35, STEP('happy up grin', dur, 35.32, 'D1', 'D2', 1), { z: 1.3, bob: .001 }]], f: (t, { A }) => { rn(t); P.forEach(p => p(t)); const q = (t + 35.32) / BEAT, k = Math.floor(q), u = q - k; A.forEach((a, i) => { a.card.position.y = Math.sin(u * Math.PI) * .2; a.a.tilt = ((k + i) % 2 ? .1 : -.1); S[i](t, k * BEAT - 35.32, [i ? .84 : -.82, .1, 1.6], .8, .38); }); } });
}
