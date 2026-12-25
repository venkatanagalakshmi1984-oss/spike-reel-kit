// Chivariki pareekshalu: finally the exam; an inspector stamps and checks a row of tyres.
import { REACH, Wd, factory, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [2.9, 10, 9.4], who: [['engineer', -1.3, 2.7, 'half smug smirk REACH']], items: [{ o: tyreGuy(1.7, 'new', 'worry'), at: [.55, 1.95, 1], jit: .02 }, { o: tyreGuy(1.7, 'new', 'worry'), at: [1.15, 3.6, .6], jit: .02 }, say('EXAM TIME', 0, 5.5, 0.53, '#e01b1b')] });
}
