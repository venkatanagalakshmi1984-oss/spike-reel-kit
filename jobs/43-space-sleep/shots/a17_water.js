// Neellu glassulo undavu, bantullaa gaallo telutaayi: water does not stay in a glass, it floats like balls.
import { Wd, ballW, glasX, isS, redX, say, show } from './spc.js';
export async function build({ dur = 4.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.5, 8.3], items: [{ o: glasX(1.6), at: [0, 3.3, .6], hide: 1.93 }, { o: redX(1.5), at: [0, 3.3, 1.0], pop: 1.39, hide: 1.93 }, { o: ballW(1.6), at: [-.6, 3.1, .8], pop: 2.03, bob: [.15, 3] }, { o: ballW(1.1), at: [.95, 4.2, .8], pop: 2.23, bob: [.15, 4] }, { o: ballW(.8), at: [1.1, 2.8, .8], pop: 2.43, bob: [.15, 5] }, { o: ballW(.7), at: [-1.2, 4.5, .8], pop: 2.53, bob: [.15, 4] }, say('NOT IN A GLASS!', 0, 5.7, 0.93, '#e01b1b', { hide: 1.99 }), say('WATER FLOATS LIKE BALLS', 0, 5.7, 2.05, '#2f7fd0')] });
}
