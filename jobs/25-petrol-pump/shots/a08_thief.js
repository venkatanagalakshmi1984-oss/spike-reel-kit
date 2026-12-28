// Pipe mooti daggara dongalaa daakkuni untundi: it hides near the mouth of the pipe like a thief.
import { Wd, endP, flat, say, show, thiefH } from './pump.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#39465e', '#141b2e'], cam: [3.0, 9.6, 8.5], items: [{ o: endP(2.7), at: [.45, 3.7, .3] }, { o: thiefH(1.7, 'smug'), at: [.1, 2.7, .7], sway: [.06, 6], pop: 0.40 }, say('NEAR THE MOUTH', 0, 5.75, 0.10, '#2f7fd0', { hide: 1.25 }), say('HIDING LIKE A THIEF', 0, 5.75, 1.33, '#e01b1b')] });
}
