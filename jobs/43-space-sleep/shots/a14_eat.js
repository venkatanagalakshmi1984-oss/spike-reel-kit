// Tinadam inko circus: eating is another circus.
import { Wd, astroP, breadP, isS, rotiP, say, show } from './spc.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.4, 8.2], items: [{ o: astroP(2.4, 'guy', 'h', 'up'), at: [0, 3.0, .7], rot: -.2, bob: [.12, 4] }, { o: breadP(.8, 'happy'), at: [-1.25, 4.4, .9], bob: [.14, 3], sway: [.3, 3] }, { o: rotiP(.8, 'happy'), at: [1.25, 4.4, .9], bob: [.14, 4], sway: [.3, 2] }, say('EATING IS A CIRCUS!', 0, 5.65, 0.23, '#8338ec')] });
}
