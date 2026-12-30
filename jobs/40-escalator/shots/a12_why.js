// Mari ekketappudu mettu enduku vangadu: but why does the step not tilt when we get on.
import { Wd, cardQ, mallS, say, show, stepG } from './esc.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.5, 8.3], who: [['babai', -.1, 1.75, 'shock worried open OPEN +sweat', { z: 1.2, y: 3.12 }]], items: [{ o: stepG(2.5, 'worry'), at: [-.05, 2.5, .8] }, { o: cardQ('?', .9), at: [1.25, 4.3, .9], pop: 1.75, sway: [.2, 6] }, say('WHY DOES IT NOT TILT?', 0, 5.7, 0.33, '#8338ec')] });
}
