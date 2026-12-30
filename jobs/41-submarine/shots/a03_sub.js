// Endukante idi submarine: because it is a submarine.
import { Wd, deepS, say, show, subP } from './sub.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.4, 8.2], items: [{ o: subP(3.8, 'smug'), at: [0, 3.4, .5], bob: [.12, 3] }, say('IT IS A SUBMARINE!', 0, 5.65, 0.97, '#e01b1b')], shake: [1.37] });
}
