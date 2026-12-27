// Acham boggulo padina dosa pindi: a bowl of white dosa batter falls into coal and turns black.
import { Wd, batter, burst, coal, room, say, show } from './ev.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = burst(scene, 60, '#22252b', .1);
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], items: [...[[-1.3, 1.95], [-.65, 2.05], [.1, 1.9], [.8, 2.05], [1.4, 1.95]].map(([x, y], i) => ({ o: coal(1.0), at: [x, y, .9 + i * .02] })), { o: batter(2.4, '#fff6df', 'happy'), at: [0, 4.6, .6], mv: [[0.60, 0.95, [0, 3.3, .6], 'in']], hide: 0.98 }, { o: batter(2.4, '#23262c', 'shout'), at: [0, 3.3, .6], pop: 0.98, jit: .015 }, say('DOSA BATTER?', 0, 5.6, 1.22, '#ffd23c')], shake: [[0.96, .09]], f: t => D(t, 0.96, [0, 3.4, 1.4], 2.6) });
}
