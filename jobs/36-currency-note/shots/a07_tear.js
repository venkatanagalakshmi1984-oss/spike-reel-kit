// Maamoolu kaagitam tadiste chirigipotundi: ordinary paper tears when wet.
import { Wd, drop, flat, halfP, say, show } from './note.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.4], items: [{ o: halfP(1.5, -1), at: [-.55, 3.1, .5], mv: [[1.71, 2.23, [-1.05, 2.8, .5], 'out']] }, { o: halfP(1.5, 1), at: [.5, 3.1, .52], mv: [[1.71, 2.23, [1.05, 2.8, .52], 'out']] }, { o: drop(.6), at: [0, 4.6, .9], pop: 1.13, mv: [[1.33, 1.68, [0, 3.4, .9], 'in']], hide: 1.83 }, say('NORMAL PAPER + WATER', 0, 5.75, 0.43, '#2f7fd0', { hide: 1.67 }), say('IT TEARS!', 0, 5.75, 1.71, '#e01b1b')], shake: [1.75] });
}
