// Anduke pedda fanlu untaayi: a giant fan starts and pulls the smoke away.
import { Wd, fan, flow, hall, say, show } from './park.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  hall(stage); const f = fan(3.2, 'happy'); const s = flow(scene, 50, '#8b939b', .16, 0);
  return show(stage, dur, { set: 'none', cam: [3.2, 9.8, 9], items: [{ o: f, at: [0, 3.4, .2], pop: 0.08 }, say('BIG FANS', 0, 5.95, 0.63, '#ffd23c')], f: t => { f.userData.blade(-t * 12); s(t, t < 1.33 ? 1 : 0, [-2.6, 1.4, 1], [-.6, 3.0, .5], .3, 1, 1.6); } });
}
