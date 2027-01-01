// Out into the rain, she rides on his shoulders
import { DANCE, RUN, Wd, cam2, h1, rainFall, shoulderY, show, splash, tuft, wetWorld } from './dd.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 460, [1, 2], 12); for (let i = 0; i < 16; i++) { const u = tuft(.9 + h1(i) * .5, '#4c8f35'); u.position.set(-6 + i * 1.1, .3, 2.9 + h1(i + 3) * .5); scene.add(u); } const sp = splash(scene, 20, .055);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-2.2, 2.3, 9.0], [-2.0, 2.3, 0], [1.6, 2.2, 7.8], [1.7, 2.2, 0]), who: [['nanna', 0, 2.75, RUN('happy up grin f:none m:kid', dur), { z: 1.1, bob: .001 }], ['chinni', 0, 1.85, DANCE('happy up grin', dur, 5.33, 'UP +seated m:tooth', 'OPEN +seated m:tooth'), { z: 1.04, bob: .001 }]], f: (t, { A }) => { rn(t); const X = stage.camera.position.x + Math.sin(t * 1.6) * .18, h = Math.abs(Math.sin(t * 10.5)) * .2; A[0].card.position.set(X, h, 1.1); A[1].card.position.set(X + Math.sin(t * 5) * .03, shoulderY(2.75, 1.85, h), 1.04); const k = Math.floor(t / .3); sp(t, k * .3, [X - .05, .12, 1.5], .9, .3); } });
}
