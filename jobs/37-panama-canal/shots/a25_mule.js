// Ante kanchara gaadida: that means the animal, a mule.
import { Wd, muleF, say, show, skyS } from './canal.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st, '#8fd6a0', '#eaffdf'), cam: [3.0, 9.4, 8.3], items: [{ o: muleF(2.3, 'smug'), at: [0, 3.4, .5], pop: 0.23, hop: [.08, 8] }, say('THE ANIMAL!', 0, 5.7, 0.81, '#e01b1b')] });
}
