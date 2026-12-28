// Tak annaaka inkaa poyinchakandi: after tak, do not fill more.
import { T, Wd, nozP, redX, say, show, stationS } from './pump.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stationS(st), cam: [2.9, 9.6, 8.5], who: [['engineer', -.95, 3.0, 'wide angry shout PUSH', { z: 1.1 }]], items: [{ o: nozP(1.9, 'worry'), at: [.85, 2.6, .8] }, { o: redX(1.4), at: [.85, 2.6, 1.1], pop: 1.50 }, say('AFTER "TAK"...', 0, 5.65, 0.20, '#2f7fd0', { hide: 1.10 }), say('DON\'T FILL MORE!', 0, 5.65, 1.15, '#e01b1b')], shake: [1.55] });
}
