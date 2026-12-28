// Kaani idi lekkala pareeksha annaaru: but this is the maths exam, she says.
import { HOLD, Wd, classS, say, show } from './pencil.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => classS(st, 'MATHS'), cam: [2.9, 9.6, 8.5], who: [['lady', .95, 3.1, [[0, 'dot smug smile hips'], [0.95, 'wide angry open ONE']], { z: .9 }], ['guy', -.85, 2.8, [[0, 'happy smug grin hips shirt:#ffb703'], [1.20, 'shock worried wavy HOLD +sweat shirt:#ffb703']], { z: 1.2 }]], items: [say('THIS IS MATHS!', 0, 5.75, 1.03, '#e01b1b')], shake: [[1.10, .1]] });
}
