// Viriste, tak: the bar breaks in two with a snap.
import { Wd, boom, clamp01, flat, handSnap, show } from './choco.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ff9d8a', '#b8202a'], cam: [3.0, 9.4, 8.6], items: [{ o: handSnap(1.35, true), at: [-.62, 3.0, .5], mv: [[0.67, 0.87, [-1.05, 3.0, .5], 'out']] }, { o: handSnap(1.35, false), at: [.62, 3.0, .5], mv: [[0.67, 0.87, [1.05, 3.0, .5], 'out']] }, { o: boom('TAK!', 2.0), at: [0, 4.5, 1.3], pop: 0.71 }], f: (t, { I }) => { const u = clamp01((t - 0.67) / .2); I[0].g.rotation.z = .3 * u; I[1].g.rotation.z = -.3 * u; }, shake: [[0.71, .13]] });
}
