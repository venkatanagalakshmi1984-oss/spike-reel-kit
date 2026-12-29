// Muppai antastula paina anta pedda crane: a huge crane on top of 30 floors.
import { Wd, bldP, craneG, say, show, skyS } from './crane.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(2, 3.4, 'smug', .5); C.userData.set(2);
  return show(stage, dur, { set: st => skyS(st), cam: [3.1, 10.2, 8.9], items: [{ o: bldP(1.9, 3.6), at: [0, 1.6, .3] }, { o: C, at: [0, 3.25, .5] }, say('30 FLOORS UP!', 0, 5.95, 0.62, '#e01b1b')], shake: [1.90] });
}
