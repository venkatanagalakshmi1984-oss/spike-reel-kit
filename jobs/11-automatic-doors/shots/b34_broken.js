// Sensor paadaindi annaadu: he complains the sensor is broken; the door has a bored face.
import { Wd, homeDoor, mug, room, say, show } from './doors.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [3.0, 9.6, 8.9], who: [['tata', -1.05, 3.0, 'wide angry - PUSH', { z: 1.6, bob: .1 }]], items: [{ o: homeDoor(2.4), at: [.8, 2.2, 1.0] }, { o: mug('smug', 1.4), at: [.8, 3.3, 1.1] }, say('SENSOR BROKEN!', 0, 5.6, 0.44, '#e01b1b')] });
}
