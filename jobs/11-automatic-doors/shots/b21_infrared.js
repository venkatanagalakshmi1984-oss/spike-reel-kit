// Atani peru infrared: name board and red light from the second watchman.
import { Wd, guard, inside, say, show } from './doors.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['inside', true], cam: [3.2, 9.6, 8.7], items: [{ o: guard(3.2, 'smug', '#b3202c'), at: [0, 3.0, .4], hop: [.08, 7] }, say('INFRARED', 0, 5.6, 0.69, '#e01b1b')], shake: [0.72] });
}
