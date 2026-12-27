// Modati charging: the cell is connected to a charger for the first time.
import { Wd, bolt, cell, charger, flat, say, show } from './ev.js';
export async function build({ dur = 1.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.9], items: [{ o: charger(1.6), at: [-1.0, 3.1, .4] }, { o: cell(1.2, 'worry'), at: [1.0, 2.8, .5], jit: .012 }, { o: bolt(1.0), at: [0, 3.4, 1], pop: 0.40, sway: [.15, 9] }, say('FIRST CHARGE', 0, 5.6, 0.05, '#1f9d4d')] });
}
