// Aaro adugu, file: step six, the file.
import { Wd, flat, pageP, say, show, stepP } from './ebook.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.3, 8.1], items: [{ o: stepP(6, 2.0, '#2f7fd0'), at: [-.7, 3.3, .5], pop: 0.20 }, { o: pageP(1.4, 'happy'), at: [1.0, 3.1, .7], pop: 1.06 }, say('THE FILE!', 0, 5.6, 1.06, '#e01b1b')], shake: [1.10] });
}
