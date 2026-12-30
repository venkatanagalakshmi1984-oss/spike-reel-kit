// Pakkana brush untundi kadaa: there is a brush at the side, right.
import { Wd, brushP, flat, say, show, stepG } from './esc.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.3, 8.2], items: [{ o: stepG(2.7, 'none'), at: [-.1, 2.75, .5] }, { o: brushP(3.0), at: [0, 4.2, .8], pop: 0.17 }, say('THE BRUSH AT THE SIDE?', 0, 5.6, 0.27, '#8338ec')] });
}
