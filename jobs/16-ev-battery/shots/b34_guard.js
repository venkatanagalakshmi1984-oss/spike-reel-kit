// Vaatannitikee oka computer kaapalaa: a computer with a stick guards the class of cells.
import { Wd, cell, room, say, show, teacher } from './ev.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [3.0, 10, 9.1], items: [{ o: teacher(2.3, 'smug'), at: [.1, 4.5, .4], pop: 1.30 }, ...[-1.4, -.7, 0, .7, 1.4].map((x, i) => ({ o: cell(.62, i % 2 ? 'happy' : 'calm'), at: [x, 2.65, 1.3], pop: 0.15 + i * .1 })), say('COMPUTER GUARD', 0, 5.95, 1.90, '#2f7fd0')] });
}
