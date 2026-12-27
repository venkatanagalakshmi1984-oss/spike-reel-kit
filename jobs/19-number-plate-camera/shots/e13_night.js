// Mari raatri: night falls on the road; the camera looks at us.
import { Wd, camP, highway, say, show } from './plate.js';
export async function build({ dur = 1.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => highway(st, true), cam: [3.1, 9.6, 8.8], items: [{ o: camP(2.3, 'worry'), at: [0, 3.8, .5] }, say('AT NIGHT?', 0, 5.75, 0.38, '#4a4f57')] });
}
