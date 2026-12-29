// Kudarakapote paina oka chinna crane petti: if that is not possible, they put a small crane on top.
import { Wd, bldP, craneG, say, show, skyS } from './crane.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = craneG(5, 2.5, 'worry', .55), C = craneG(1, 1.7, 'smug', .4);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.8, 8.6], items: [{ o: bldP(2.1, 3.2), at: [-.9, 1.2, .4] }, { o: B, at: [.95, 1.0, .5] }, { o: C, at: [-1.0, 2.8, .8], pop: 1.60 }, say('NOT POSSIBLE?', 0, 5.85, 0.30, '#2f7fd0', { hide: 1.50 }), say('A SMALL CRANE!', 0, 5.85, 1.58, '#e01b1b')], shake: [1.65] });
}
