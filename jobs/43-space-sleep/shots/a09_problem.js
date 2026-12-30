// Kaani oka kashtam: but there is one problem.
import { Wd, astroP, say, show, spaceS, warnT } from './spc.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => spaceS(st), cam: [2.9, 9.3, 8.1], items: [{ o: astroP(2.5, 'babai', 's', 'down'), at: [0, 3.1, .5], bob: [.1, 3] }, { o: warnT(1.1), at: [1.15, 4.5, .8], pop: 0.80, pulse: [.06, 10] }, say('ONE PROBLEM...', 0, 5.6, 0.20, '#e01b1b')] });
}
