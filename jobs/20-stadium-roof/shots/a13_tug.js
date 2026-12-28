// Taadu laage aatalo evaroo gelavanattu: tug of war and nobody wins.
import { REACH, Wd, flat, ropeP, say, show, yard } from './stadium.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.8, 9.8, 8.9], who: [['babai', -.95, 2.8, 'wide angry flat REACH +sweat', { z: 1.0, tilt: .16, jit: .02 }], ['mama', .95, 2.8, 'wide angry - PUSH +sweat', { z: 1.0, tilt: -.16, jit: .02 }]], items: [{ o: ropeP(2.2), at: [0, 1.8, 1.3], jit: .03 }, say('TUG OF WAR', 0, 5.6, 0.13, '#2f7fd0', { hide: 1.33 }), say('NO WINNER!', 0, 5.6, 1.38, '#e01b1b')] });
}
