// Camera cooling glasses teesesinattu: the camera takes off its sunglasses.
import { Wd, camFront, clamp01, dark, say, shades, show } from './cctv.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st), cam: [3.1, 9.6, 8.7], items: [{ o: camFront(3.0, 'happy'), at: [0, 3.4, .3] }, { o: shades(1.7), at: [0, 3.62, 1.2], mv: [[1.10, 1.50, [1.15, 4.75, 1.2], 'out']] }, say('SUNGLASSES OFF', 0, 5.95, 1.15, '#ffd23c')], f: (t, { I }) => { I[0].u.on(t > 1.10 ? 1 : 0); I[1].g.rotation.z = -.5 * clamp01((t - 1.10) / .4); } });
}
