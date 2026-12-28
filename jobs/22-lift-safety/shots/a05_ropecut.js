// Taadu tegite lift kinda padipotundaa: if the rope breaks, does the lift fall.
import { Wd, boom, liftB, ropeV, say, shaftS, show } from './lift.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shaftS(st), cam: [3.0, 9.8, 8.8], items: [{ o: ropeV(2.2), at: [0, 5.75, .4] }, { o: liftB(1.8, 'worry'), at: [0, 3.55, .5], mv: [[0.88, 2.03, [0, 1.9, .5], 'in']], mood: [[0, 'worry'], [0.83, 'shout']] }, { o: boom('SNAP!', 1.4), at: [.95, 4.85, 1.0], pop: 0.34, hide: 1.23 }, say('WILL IT FALL?', 0, 5.8, 1.26, '#e01b1b', { z: 1.6 })], shake: [0.38] });
}
