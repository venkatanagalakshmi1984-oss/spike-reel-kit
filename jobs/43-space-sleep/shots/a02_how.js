// Mari elaa padukuntaaru: then how do they sleep.
import { Wd, astroP, cardQ, isS, say, show } from './spc.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.4, 8.2], items: [{ o: astroP(2.6, 'guy', 'o', 'up'), at: [0, 3.1, .7], bob: [.12, 3], sway: [.1, 2] }, { o: cardQ('?', .85), at: [1.2, 4.5, .9], pop: 0.37, sway: [.2, 6] }, say('HOW DO THEY SLEEP?', 0, 5.65, 0.17, '#8338ec')] });
}
