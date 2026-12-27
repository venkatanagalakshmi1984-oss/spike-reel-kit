// Cell ki oka pedda satruvu, tema: a cell trembles in front of the moisture villain.
import { Wd, cell, flat, moist, say, show } from './ev.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a6bd0', '#33206b'], cam: [3.1, 9.8, 8.9], items: [{ o: cell(.95, 'worry'), at: [-1.2, 2.6, .8], jit: .025 }, { o: moist(2.4, 'smug'), at: [4, 3.5, .4], mv: [[0.90, 1.60, [.75, 3.5, .4], 'out']], bob: [.1, 6], mood: [[2.00, 'angry']] }, say('ENEMY: WATER', 0, 5.95, 2.00, '#2f7fd0')], shake: [1.60, 2.00] });
}
