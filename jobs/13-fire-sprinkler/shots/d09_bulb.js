// Aa sprinkler madhyalo chinna gaaju gottam choodandi: close up on the head: a small glass bulb in the middle.
import { Wd, arrow2, flat, head, say, show } from './sprink.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#dff1ff', '#8fc0ea'], cam: [3.3, 10, 7.8], items: [{ o: head(3.2), at: [0, 5.9, .2] }, { o: arrow2(1.1), at: [-1.45, 3.3, .8], pop: 0.80, bob: [.12, 9] }, say('GLASS BULB', 0, 5.7, 1.10, '#ffd23c', { z: 1 })] });
}
