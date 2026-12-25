// Idi vini maa taatayya vesavilo challagaa untundani: sweating Taatayya under a hot sun gets an idea.
import { Wd, bulb2, faced, say, show, sun, yard } from './sprink.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 9], who: [['tata', -.6, 2.9, [[0, 'half worried - hips +sweat'], [1.50, 'happy up - ONE']]]], items: [{ o: faced(sun(1.7), 'smug', .9), at: [1.0, 5.4, -.5], pulse: [.05, 7] }, { o: bulb2(1.0), at: [.6, 3.6, 1.5], pop: 1.50 }, say('COOL IDEA!', -.3, 5.6, 1.90, '#ffd23c')] });
}
