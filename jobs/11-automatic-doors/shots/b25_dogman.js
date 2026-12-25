// Manishaa kukkaa ani deeniki saadhaaranangaa teleedu: the box looks at a man and a dog and cannot tell.
import { Wd, dog, flat, guard, say, show } from './doors.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe3ff', '#6d93e0'], cam: [3.0, 9.8, 9.2], who: [['guy', -1.15, 2.6, 'happy up grin wave']], items: [{ o: dog(1.8), at: [1.0, 1.85, 1.2], hop: [.1, 9] }, { o: guard(1.9, 'worry'), at: [0, 4.6, .4], sway: [.12, 7] }, say('SAME SAME?', 0, 6.0, 1.70, '#ffd23c')] });
}
