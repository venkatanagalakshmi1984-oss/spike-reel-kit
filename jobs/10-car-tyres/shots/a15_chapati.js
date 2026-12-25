// Chapati laagaa vattutaayi: just like a chapati under a rolling pin, but black.
import { Wd, chapati, pinRoll, room, say, show } from './tyre.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [3.0, 9.8, 9], items: [{ o: chapati(2.8), at: [0, 3.2, .5], grow: [0, .9, .5, 1] }, { o: pinRoll(3.6), at: [0, 3.0, 1], bob: [.9, 9] }, say('LIKE CHAPATI', 0, 5.6, 0.10, '#ffd23c')] });
}
