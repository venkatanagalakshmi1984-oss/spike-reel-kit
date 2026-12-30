// Ekkadaa daachaledu: they are not hidden anywhere.
import { Wd, boxS, flat, redX, say, show } from './esc.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.3, 8.4], items: [{ o: boxS(2.7), at: [0, 3.2, .5] }, { o: redX(2.1), at: [0, 3.1, 1.0], pop: 0.57 }, say('NOT HIDDEN!', 0, 5.65, 0.11, '#e01b1b')], shake: [0.62] });
}
