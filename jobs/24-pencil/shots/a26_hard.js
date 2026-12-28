// Mattee ekkuva unte geeta gattigaa letagaa: more clay makes a hard, light line.
import { Wd, clayP, flat, graphP, pic, rr, say, show, strokeP } from './pencil.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.8, 8.7], items: [{ o: clayP(1.7, 'happy'), at: [-.95, 4.2, .4], pop: 0.27 }, { o: graphP(.95, 'calm'), at: [1.05, 4.1, .4], pop: 0.47 }, { o: pic(1000, 460, 3.4, g => rr(g, 20, 20, 960, 420, 30, '#fffdf3', '#1c1612', 24)), at: [0, 2.45, .5] }, { o: strokeP(2.8, 12, '#a9b0b8'), at: [0, 2.45, .7], pop: 1.80 }, say('MORE CLAY', 0, 5.75, 0.37, '#8a6a44', { hide: 1.77 }), say('HARD AND LIGHT', 0, 5.75, 1.80, '#2f7fd0')] });
}
