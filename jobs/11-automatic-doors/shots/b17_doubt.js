// Watchman ki doubt: the box scratches its head with question marks.
import { Wd, flat, guard, say, show } from './doors.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe3ff', '#6d93e0'], cam: [3.1, 9.4, 8.6], items: [{ o: guard(3.0, 'worry'), at: [0, 3.1, .4], sway: [.1, 8] }, say('MAN OR WALL?', 0, 5.6, 0.52, '#ffd23c')] });
}
