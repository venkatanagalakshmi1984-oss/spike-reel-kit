// Ginne ekkuvagaa koora veditone vedekkutundi: the bowl gets hot mostly from the curry.
import { Wd, arrow2, curry, flat, pop, say, show } from './micro.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.6], items: [{ o: curry(3.0, 'worry'), at: [0, 2.7, .4], jit: .012 }, ...[-1, 1].map(s => ({ o: arrow2(.7, '#e01b1b'), at: [s * .55, 3.35, 1.0], rot: -Math.PI / 2 - s * .4, pop: 1.17, bob: [.08, 9] })), say('AND THE BOWL?', 0, 5.6, 0.12, '#2f7fd0', { hide: 1.12 }), say('HEATED BY CURRY!', 0, 5.6, 1.17, '#e01b1b')] });
}
