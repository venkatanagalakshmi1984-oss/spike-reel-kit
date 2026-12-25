// Maa amma chooste gundrangaa raaledu antundi: Amma inspects a crooked chapati and scolds.
import { Wd, chapati, flat, room, say, show } from './tyre.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9], who: [['amma', -1.2, 2.9, [[0, 'half flat flat hips'], [1.13, 'wide angry shout PUSH']], { bob: .08 }]], items: [{ o: chapati(2.0, true, 'worry'), at: [.75, 3.1, 1], sway: [.12, 8] }, say('NOT ROUND!', .1, 5.4, 1.18, '#e01b1b')], shake: [1.18] });
}
