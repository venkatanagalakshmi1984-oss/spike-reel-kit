// Ade ee door ki watchman: the box salutes with a cap and name tag.
import { Wd, flat, guard, say, show } from './doors.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe3ff', '#6d93e0'], cam: [3.2, 9.6, 8.8], items: [{ o: guard(3.3, 'happy'), at: [0, 3.2, .4], pop: 0.03, hop: [.1, 8] }, say('WATCHMAN', 0, 5.7, 0.78, '#2f7fd0')] });
}
