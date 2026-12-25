// Watchman arustaadu evaro vastunnaaru talupu tiy: the box shouts through a loudspeaker.
import { Wd, flat, guard, say, show } from './doors.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd9a8', '#ff7a5c'], cam: [3.3, 9.8, 8.6], items: [{ o: guard(3.3, 'shout'), at: [0, 3.0, .4], jit: .03, pulse: [.03, 18] }, say('SOMEONE IS COMING!', 0, 5.7, 1.43, '#e01b1b', { hide: 2.33 }), say('OPEN THE DOOR!', 0, 5.7, 2.34, '#1f9d4d')], shake: [0.43, [1.43, .06], [2.34, .08]] });
}
