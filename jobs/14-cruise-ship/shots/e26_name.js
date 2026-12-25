// Vaati peru stabilizerlu: one big fin with a face and its name.
import { Wd, faced, flat, pic, poly, say, show } from './cruise.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#3a8fd0', '#0f3d66'], cam: [3.1, 9.6, 8.8], items: [{ o: faced(pic(900, 420, 3.6, g => poly(g, [[20, 60], [740, 90], [890, 210, 740, 330], [20, 360]], '#ffb703', 20)), 'happy', 1.3, -.2, 0), at: [0, 3.0, .3], sway: [.12, 6] }, say('STABILIZER', 0, 5.6, 0.68, '#ffd23c')] });
}
