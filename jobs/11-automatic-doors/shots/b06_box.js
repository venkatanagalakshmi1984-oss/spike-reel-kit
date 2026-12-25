// Door paina oka chinna dabbaa untundi: the camera finds the small box above the door.
import { Wd, arrow2, guard, mall, say, show } from './doors.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, '');
  return show(stage, dur, { set: 'none', cam: [4.1, 10, 7.6], items: [{ o: guard(1.7, 'smug'), at: [0, 5.1, .7], sway: [.05, 5] }, { o: arrow2(1.1), at: [-1.15, 4.1, 1.5], pop: 1.85, rot: .75, pulse: [.1, 9] }, say('SMALL BOX', 0, 6.5, 2.25, '#ffd23c')] });
}
