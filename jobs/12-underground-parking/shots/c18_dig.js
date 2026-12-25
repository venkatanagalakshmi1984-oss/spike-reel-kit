// Ippudu lopali matti tavvadam modalu: between the two walls the soil is dug out.
import { G, Wd, clamp01, claw, flow, ground, pit, say, show, slot } from './park.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const p = pit(2.8); scene.add(p); const L = slot(.3, '#b9bfc5'), R = slot(.3, '#b9bfc5'); scene.add(L, R); L.userData.fill(-1.55, .6, G + .1); R.userData.fill(1.55, .6, G + .1); const D = flow(scene, 60, '#8a5a2b', .13, 0);
  return show(stage, dur, { set: 'none', cam: [3.3, 10.2, 9.2], items: [{ o: claw(1.0), at: [0, 4.6, -.6], hop: [1.0, 5] }, say('NOW DIG!', 0, 6.2, 0.86, '#ffd23c')], f: (t, { I }) => { const d = .3 + 2.7 * clamp01((t - 0) / 2); p.userData.set(d); I[0].g.position.y = G - d + .75 + .7 * Math.abs(Math.sin(t * 5)); D(t, 1, [0, G - d + .3, -.4], [1.9, 5.0, -.3], .9, .4, 1.1); } });
}
