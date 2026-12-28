// Okka photo ki bhayapadi vanikipotunnaadu: he shakes with fear in front of one photo.
import { HOLD, Wd, palace, photoF, say, show } from './holmes.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => palace(st), cam: [2.9, 9.8, 8.8], who: [['king', -1.0, 2.9, [[0, 'wide worried wavy HOLD +sweat'], [1.97, 'shock worried open HOLD +sweat']], { z: 1.2, jit: .03 }]], items: [{ o: photoF(1.8, 'smug'), at: [.8, 3.25, .7], mood: [[0, 'smug'], [1.97, 'angry']], pulse: [.04, 7], sway: [.06, 6] }, say('SCARED OF A PHOTO!', 0, 5.6, 0.67, '#e01b1b')], shake: [[1.97, .05]] });
}
