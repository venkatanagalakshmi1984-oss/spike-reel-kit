// Naa sweater rendu nimishaalu pettanaa: shall I put my sweater in for two minutes.
import { REACH, Wd, kitS, micro, pop, say, show, sweater } from './micro.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => kitS(st), cam: [2.9, 9.8, 8.7], who: [['tata', -1.05, 2.9, 'happy up - REACH', { z: 1.2 }]], items: [{ o: micro(2.2, 'worry'), at: [.8, 2.5, .4], jit: .012 }, { o: sweater(1.35, 'worry'), at: [.25, 4.0, 1.2], pop: 0.37, sway: [.1, 7] }, say('2 MINUTES?', 0, 5.75, 1.15, '#ffd23c')] });
}
