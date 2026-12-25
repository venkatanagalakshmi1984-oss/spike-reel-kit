// Maamoolu talupu mundu chetulu oopaadu: he waves his hands at an ordinary wooden door.
import { Wd, homeDoor, room, say, show } from './doors.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [3.0, 9.8, 9], who: [['tata', -1.0, 3.0, [[0, 'happy up - wave'], [0.70, 'happy up - UP'], [1.00, 'happy up - OPEN'], [1.30, 'happy up - UP'], [1.60, 'happy up - OPEN']], { bob: .16, f: 14, z: 1.6 }]], items: [{ o: homeDoor(2.4), at: [.8, 2.2, 1.0] }, say('OPEN! OPEN!', 0, 5.5, 0.75, '#ffd23c')] });
}
