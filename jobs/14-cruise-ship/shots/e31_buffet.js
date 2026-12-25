// Kaani balance kosamani bhojanam rendu pakkalaa: inside the ship restaurant he holds food on both sides.
import { Wd, plate, room, say, show } from './cruise.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 8.9], who: [['tata', 0, 3.0, [[0, 'dot smug - hips'], [1.73, 'happy up - OPEN']], { z: 1.4 }]], items: [{ o: plate(1.2), at: [-1.15, 2.75, 1.7], pop: 2.33 }, { o: plate(1.2), at: [1.15, 2.75, 1.7], pop: 2.63 }, say('BALANCE...', 0, 5.5, 0.73, '#1f9d4d')] });
}
