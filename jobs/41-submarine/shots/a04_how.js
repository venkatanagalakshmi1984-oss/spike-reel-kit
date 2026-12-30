// Mari kaavaalani elaa munugutundi: but how does it sink on purpose.
import { Wd, cardQ, flat, say, show, subP, topS } from './sub.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => topS(st), cam: [2.9, 9.4, 8.3], who: [['babai', -.95, 2.9, 'dot up flat THINK', { z: 1.2 }]], items: [{ o: subP(2.2, 'smug'), at: [.75, 3.95, .8], bob: [.06, 4] }, { o: cardQ('?', .8), at: [-.35, 4.35, 1.0], pop: 1.07, sway: [.2, 6] }, say('SINK ON PURPOSE? HOW?', 0, 5.7, 0.47, '#8338ec')] });
}
