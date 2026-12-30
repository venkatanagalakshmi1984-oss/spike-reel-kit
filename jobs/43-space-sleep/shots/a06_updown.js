// Paina kinda anede undadu: there is no up or down.
import { Wd, redX, say, show, spaceS, upDn } from './spc.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => spaceS(st, false), cam: [3.0, 9.4, 8.2], items: [{ o: upDn(1.7, true), at: [-.9, 3.6, .5], pop: 0.17 }, { o: upDn(1.7, false), at: [.9, 3.6, .5], pop: 0.85 }, { o: redX(2.3), at: [0, 3.6, 1.0], pop: 1.67 }, say('NO UP, NO DOWN!', 0, 5.65, 0.97, '#e01b1b')], shake: [1.72] });
}
