// Daani chuttoo pedda khaalee tankulu: big empty tanks all around it.
import { Wd, arrow2, deepS, say, show, subX } from './sub.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = subX(3.8, {});
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.5, 8.2], items: [{ o: X, at: [0, 3.4, .5] }, { o: arrow2(.7, '#e01b1b'), at: [-1.0, 4.6, .9], rot: -Math.PI / 2, pop: 1.00, bob: [.1, 8] }, { o: arrow2(.7, '#e01b1b'), at: [1.1, 4.6, .9], rot: -Math.PI / 2, pop: 1.20, bob: [.1, 8] }, say('BIG EMPTY TANKS', 0, 5.7, 0.90, '#e01b1b')] });
}
