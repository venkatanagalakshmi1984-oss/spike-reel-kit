// Ventane motor lestundi: the sleepy motor wakes with a jump.
import { Wd, flat, motorGuy, say, show } from './doors.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffd0', '#6cc46a'], cam: [3.1, 9.6, 8.8], items: [{ o: motorGuy(3.5), at: [0, 3.0, .4], mood: [[0, 'sleepy'], [0.58, 'shout'], [0.93, 'happy']], mv: [[0.58, 0.73, [0, 3.7, .4], 'out'], [0.73, 0.93, [0, 3.0, .4], 'in']] }, say('WAKE UP!', 0, 5.6, 0.58, '#ffd23c')], shake: [0.58], f: (t, { I }) => I[0].u.wheel(t > 0.73 ? -t * 14 : 0) });
}
