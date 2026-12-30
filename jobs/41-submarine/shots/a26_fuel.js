// Mari bayatiki enduku vastaayi, indhanam kosam kaadu: then why do they come out, not for fuel.
import { Wd, cardQ, flat, fuelC, redX, say, show } from './sub.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: fuelC(2.0), at: [0, 3.4, .5], pop: 1.87 }, { o: cardQ('?', 1.6, '#8338ec'), at: [0, 3.4, .5], pop: 0.17, hide: 1.87, sway: [.2, 6] }, { o: redX(2.0), at: [0, 3.3, 1.0], pop: 2.77 }, say('WHY COME UP THEN?', 0, 5.65, 0.13, '#8338ec', { hide: 1.97 }), say('NOT FOR FUEL!', 0, 5.65, 2.01, '#e01b1b')], shake: [2.87] });
}
