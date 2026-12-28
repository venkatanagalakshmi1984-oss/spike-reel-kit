// Repu anna pani eppudainaa ayindaa: has anything left for tomorrow ever been done.
import { Wd, crossP, flat, say, show, todoP } from './holmes.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [2.9, 9.4, 8.4], items: [{ o: todoP(2.7), at: [0, 3.3, .4], sway: [.02, 5] }, ...[0, 1, 2].map(i => ({ o: crossP(.42), at: [-.9, 3.63 - i * .63, .8], pop: 1.37 + i * .26 })), say('NEVER HAPPENS!', 0, 5.6, 1.89, '#e01b1b')], shake: [1.93] });
}
