// Aa randhraanni moosestundi: it closes the hole.
import { Wd, endP, flat, pic, poly, redX, say, show } from './pump.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.5, 8.3], items: [{ o: endP(2.5), at: [0, 3.8, .3] }, { o: pic(1000, 1000, 5.4, g => { poly(g, [[-20, 60], [120, 10, 250, 60], [380, 110, 500, 60], [620, 10, 750, 60], [880, 110, 1020, 60], [1020, 1020], [-20, 1020]], 'rgba(255,170,20,.9)', 16); }), at: [0, -2.6, .7], mv: [[0.02, 0.77, [0, 1.05, .7]]] }, { o: redX(.9), at: [-.31, 3.0, 1.0], pop: 0.79 }, say('HOLE CLOSED!', 0, 5.7, 0.67, '#e01b1b')], shake: [0.83] });
}
