// The smell lifts him by the nose and he floats through the air
import { GB, RUN, Wd, aroma, birds, cam2, show, village } from './gg.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'gold', g: 'mud', d: { a: .3, n: 12 } }); const ar = aroma(scene, '#ffb3d0', 3); const bd = birds(scene, 4);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-1.2, 2.9, 8.4], [-1.0, 2.9, 0], [1.2, 2.8, 7.8], [1.1, 2.9, 0]), who: [['ravi', 0, 2.5, [[0, 'happy up smile RUN l:dance1'], [GB, 'happy up grin OPEN l:dance2'], [GB * 2, 'happy up smile RUN l:dance1'], [GB * 3, 'happy up grin OPEN l:dance2']], { z: 1.0, bob: .001 }], ['gopi', -2.0, 1.8, 'wide up open UP', { z: 0, bob: .06, f: 11 }], ['sita', 2.9, 1.75, 'wide up open point', { z: -1.4, bob: .06, f: 11 }]], f: (t, { A }) => { const x = stage.camera.position.x - .95, y = 1.5 + Math.sin(t * 2.7) * .22; A[0].card.position.set(x, y, 1.0); A[0].a.tilt = -.95 + Math.sin(t * 2.7) * .1; ar(t, [x + 2.6, 3.3, .9], [x + 1.55, y + .95, 1.15], .22); bd(t, x - 4, 7.6, -12); } });
}
