// Ventane talupu moosukuntundi tak: at once the door shuts, tak.
import { Wd, boom, clamp01, flat, flow, gateC, say, show } from './pump.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = gateC(3.8), F = flow(scene, 60, '#ffb31a', .1);
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [3.0, 9.6, 8.4], items: [{ o: D, at: [0, 2.8, .4] }, { o: boom('TAK!', 1.9), at: [1.0, 4.5, 1.1], pop: 1.36 }, say('THE DOOR SHUTS', 0, 5.75, 0.46, '#1c1612')], shake: [[1.38, .13]], f: t => { const u = clamp01((t - 1.13) / .2); D.userData.shut(u); F(t, 1, [-2.6, 2.9, .5], [u > .5 ? -.4 : 2.6, 2.9, .5], 0, .8, 1.6); } });
}
