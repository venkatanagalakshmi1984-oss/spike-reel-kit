// Police station ki phone chesaadu: he calls the police station on the old red phone.
import { HOLD, Wd, phoneOld, room, say, show } from './plate.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], who: [['tata', -.95, 3.0, 'happy smug - HOLD', { z: 1.4 }]], items: [{ o: phoneOld(1.6), at: [.95, 2.9, 1.5], jit: .012 }, say('HELLO, POLICE?', 0, 5.65, 0.67, '#2f7fd0')] });
}
