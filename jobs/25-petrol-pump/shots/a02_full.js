// Tank nindindi tak: the tank fills up, and tak.
import { Wd, boom, clamp01, flat, flow, say, show, tankC } from './pump.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = tankC(3.5), F = flow(scene, 40, '#ffb31a', .08);
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.6, 8.6], items: [{ o: T, at: [0, 2.5, .4] }, { o: boom('TAK!', 2.0), at: [-.6, 4.7, 1.2], pop: 1.34 }, say('TANK FULL', 0, 5.75, 0.46, '#1f9d4d', { hide: 1.32 })], shake: [[1.36, .11]], f: t => { const u = clamp01((t - 0.00) / 1.3); T.userData.lv(.15 + .87 * u); F(t, u < 1 ? 1 : 0, [.74, 5.2, .6], [.74, 1.6 + u * 1.4, .6], 0, .2, 2); } });
}
