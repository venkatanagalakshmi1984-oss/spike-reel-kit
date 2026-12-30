// Bayatiki choodataaniki maamoolugaa kitikeelu undavu: usually there are no windows to look outside.
import { Wd, drivS, redX, say, show, winP } from './sub.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => drivS(st), cam: [3.0, 9.4, 8.2], items: [{ o: winP(2.5), at: [0, 3.4, .6] }, { o: redX(2.2), at: [0, 3.4, 1.0], pop: 2.16 }, say('TO LOOK OUTSIDE...', 0, 5.65, 0.20, '#2f7fd0', { hide: 1.68 }), say('NO WINDOWS!', 0, 5.65, 1.72, '#e01b1b')], shake: [2.20] });
}
