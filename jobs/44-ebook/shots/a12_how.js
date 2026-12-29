// Mari elaa cheyaali: so how do we make one.
import { Wd, cardQ, flat, homeS, say, show } from './ebook.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#ffd9c2'), cam: [2.9, 9.4, 8.4], who: [['babai', 0, 3.0, 'dot worried flat THINK', { z: 1.0 }]], items: [...[[-1.2, 3.6], [1.2, 3.7], [0, 4.75]].map(([x, y], i) => ({ o: cardQ('?', .8, ['#e01b1b', '#2f7fd0', '#8338ec'][i]), at: [x, y, .9], pop: 0.27 + i * .2, sway: [.2, 5] })), say('SO, HOW TO MAKE ONE?', 0, 5.65, 0.77, '#e01b1b')] });
}
