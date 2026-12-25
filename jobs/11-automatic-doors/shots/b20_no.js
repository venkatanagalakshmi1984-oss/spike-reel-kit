// Kaadu, akkada rendo watchman untaadu: STOP; a second box drops in, coloured red.
import { Wd, flat, guard, say, show } from './doors.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.2, 9.8, 9], items: [say('NO!', 0, 4.0, 0.01, '#e01b1b', { hide: 0.87, w: 3 }), { o: guard(1.9, 'happy'), at: [-1.0, 3.2, .4], pop: 0.87 }, { o: guard(1.9, 'smug', '#b3202c'), at: [1.0, 8, .6], mv: [[1.47, 1.82, [1.0, 3.2, .6], 'in']] }, say('WATCHMAN No. 2', 0, 5.6, 1.87, '#ffd23c')], shake: [[0.07, .08], 1.82] });
}
