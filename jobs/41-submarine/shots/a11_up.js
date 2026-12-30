// Mari paiki raavaalante: and to come up.
import { Wd, arrow2, deepS, say, show, subX } from './sub.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = subX(3.6, { k0: 1, crew: 's' });
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.4, 8.2], items: [{ o: X, at: [0, 2.9, .5] }, { o: arrow2(1.0, '#ffd23c'), at: [0, 4.3, .9], rot: Math.PI / 2, pop: 0.43, bob: [.14, 7] }, say('HOW TO COME UP?', 0, 5.65, 0.43, '#8338ec')] });
}
