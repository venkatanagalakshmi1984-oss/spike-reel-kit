// Idi cells ki class teacher: the cells sit in class in front of the computer teacher.
import { Wd, cell, pic, room, rr, say, show, teacher, txt } from './ev.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [3.0, 9.8, 9], items: [{ o: pic(1000, 560, 3.7, g => { rr(g, 12, 12, 976, 536, 20, '#1f5a41', '#8a4a22', 34); txt(g, '1 CELL = 1 SEAT', 500, 110, 80, '#fff', 860); }), at: [0, 4.6, -.6] }, { o: teacher(2.0, 'smug'), at: [.1, 4.0, .4], sway: [.04, 6] }, ...[-1.3, -.45, .45, 1.3].map((x, i) => ({ o: cell(.7, 'worry'), at: [x, 2.6, 1.2] })), say('CLASS TEACHER', 0, 6.1, 0.85, '#ffd23c')] });
}
