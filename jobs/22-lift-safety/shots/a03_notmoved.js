// Lift inkaa kadalane ledu: the lift has not even moved.
import { Wd, flat, liftDoor, say, show } from './lift.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.6, 8.6], items: [{ o: liftDoor(2.9, '0', 'sleepy'), at: [0, 3.0, .4] }, say('NOT EVEN MOVING!', 0, 5.75, 1.30, '#e01b1b')], shake: [1.35] });
}
