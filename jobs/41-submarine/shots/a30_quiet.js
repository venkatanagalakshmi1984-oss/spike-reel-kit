// Lopala andaroo chaalaa nissabdangaa undaali: inside everyone must be very quiet.
import { Wd, drivS, flat, say, show, talk } from './sub.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => drivS(st), cam: [2.9, 9.4, 8.2], who: [['boss', -1.0, 2.8, 'wide up flat ONE', { z: 1.0 }], ['guy', .95, 2.7, 'dot worried flat PRAY', { z: 1.0 }]], items: [{ o: talk('SHHH...', 1.8), at: [-.3, 3.95, 1.1], pop: 0.93 }, say('EVERYONE MUST BE', 0, 5.6, 0.53, '#2f7fd0', { hide: 1.49 }), say('VERY QUIET!', 0, 5.6, 1.53, '#8338ec')] });
}
