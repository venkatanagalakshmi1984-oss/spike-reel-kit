// Gaali aagagaane: when the air stops.
import { Wd, airP, flat, redX, say, show } from './pump.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.5, 8.6], items: [{ o: airP(2.6, 'worry'), at: [0, 2.9, .5] }, { o: redX(1.8), at: [0, 2.9, 1.0], pop: 0.57 }, say('AIR STOPS', 0, 5.6, 0.32, '#e01b1b')], shake: [0.62] });
}
