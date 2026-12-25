// Lopala nunchi naayanamma arichindi mundu gadiya tiyyandi: grandmother shouts from behind the bolted door; the bolt slides.
import { Wd, boltPic, clamp01, flat, room, say, show } from './doors.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = boltPic(2.1);
  return show(stage, dur, { set: 'room', cam: [3.1, 9.6, 8.6], who: [['amma', -1.05, 2.9, [[0, 'half angry flat hips hairc:#c9ccd1 shirt:#8f5bd6'], [1.01, 'wide angry shout PUSH hairc:#c9ccd1 shirt:#8f5bd6']], { bob: .12, f: 12, z: 1.6 }]], items: [{ o: B, at: [.72, 3.5, .8], pop: 1.63, jit: .01 }, say('OPEN THE BOLT FIRST!', 0, 5.6, 1.83, '#e01b1b')], shake: [1.03, [1.83, .06]], f: t => B.userData.slide(Wd.ease(clamp01((t - 2.33) / .4))) });
}
