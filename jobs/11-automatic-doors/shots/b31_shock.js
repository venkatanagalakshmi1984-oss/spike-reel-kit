// Current ledu, janam maatram shock: no plug needed, but the people are shocked.
import { HOLD, Wd, cross, desert, plug, say, show } from './doors.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'desert', cam: [3.0, 9.8, 9], who: [['farmer', -1.3, 2.5, [[0, 'dot up smile hips'], [1.02, 'shock worried shout UP +sweat']], { bob: .12, f: 13 }], ['lady', 0, 2.4, [[0, 'dot up smile hips'], [1.02, 'shock worried open HOLD']], { bob: .12, f: 12 }], ['mama', 1.3, 2.6, [[0, 'dot up smile hips'], [1.02, 'shock worried shout UP']], { bob: .12, f: 14 }]], items: [{ o: plug(1.4), at: [-.7, 4.6, .6], pop: 0.07 }, { o: cross(1.0), at: [-.2, 4.2, 1], pop: 0.42 }, say('SHOCK!', .4, 5.7, 1.67, '#ffd23c')], shake: [0.42, [1.67, .08]] });
}
