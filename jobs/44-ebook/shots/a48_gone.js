// Pustakam potundi, paruvu koodaa potundi: the book goes, and your good name goes too.
import { REACH, Wd, bookC, homeS, nameTg, say, show } from './ebook.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.4], who: [['babai', -1.0, 2.9, [[0, 'shock worried open REACH'], [1.17, 'sad worried sad hips +sweat']], { z: 1.0 }]], items: [{ o: bookC(1.5, 'sad', '#4a4f57', 'COPIED'), at: [.85, 3.3, .8], mv: [[0.47, 1.17, [2.9, 5.2, .8], 'in']], sway: [.1, 8] }, { o: nameTg(1.6), at: [.85, 3.0, .8], pop: 1.19, mv: [[1.72, 2.37, [.85, -1.4, .8], 'in']] }, say('THE BOOK IS GONE', 0, 5.7, 0.17, '#2f7fd0', { hide: 1.17 }), say('YOUR GOOD NAME TOO!', 0, 5.7, 1.21, '#e01b1b')], shake: [1.77] });
}
