// Oka vaipu podugu cheyyi baruvulu ettutundi: a long arm on one side lifts the loads.
import { Wd, arrow2, brickP, cable, craneG, say, show, siteS } from './crane.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(4, 4.0, 'happy', .6);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.5], items: [{ o: C, at: [.35, 1.35, .4] }, { o: cable(1.2, .06), at: [-1.2, 3.85, .6] }, { o: brickP(1.1), at: [-1.2, 3.0, .8], pop: 2.00, bob: [.12, 3] }, { o: arrow2(1.4, '#e01b1b'), at: [-1.0, 5.25, .9], rot: Math.PI, pop: 0.70, hide: 2.00 }, say('A LONG ARM', 0, 5.95, 0.75, '#e01b1b', { hide: 2.00, z: 1.5 }), say('LIFTS THE LOAD', 0, 5.95, 2.04, '#2f7fd0', { z: 1.5 })] });
}
