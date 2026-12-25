// Anduke citylalo bhoomi kinde parking kadataaru: the ground opens like a cake: cars parked below the city.
import { Wd, clamp01, ground, say, show, updown } from './park.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const u = updown(2.8);  scene.add(u);
  return show(stage, dur, { set: 'none', cam: [3.4, 10.4, 9.4], items: [say('PARKING BELOW!', 0, 6.4, 1.93, '#ffd23c')], f: t => u.userData.set(3, 5 * clamp01((t - 1.23) / 1.1)) });
}
