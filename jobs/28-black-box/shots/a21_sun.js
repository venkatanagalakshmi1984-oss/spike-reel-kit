// Maa baabai endalo aidu nimishaalake out: Baabai is out in five minutes in the sun.
import { HOLD, Wd, desert, say, show, sunBig } from './bbox.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'desert', cam: [2.9, 9.7, 8.6], who: [['babai', -.3, 3.0, [[0, 'happy up smile hips'], [0.87, 'shock worried wavy HOLD +sweat'], [2.17, 'sleepy worried wavy hips +sweat']], { z: 1.2, tilt: 0 }]], items: [{ o: sunBig(1.6), at: [1.0, 4.4, .3], spin: .4 }, say('MY BABAI IN THE SUN', 0, 5.7, 0.17, '#2f7fd0', { hide: 1.37 }), say('OUT IN 5 MINUTES!', 0, 5.7, 1.43, '#e01b1b')], shake: [2.22] });
}
