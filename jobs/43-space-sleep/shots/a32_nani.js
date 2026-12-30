// Naayanamma andi, aa pottato telaru lendi: Grandma says with that belly you will not float.
import { REACH, Wd, arrow2, bellyT, homeS, say, show } from './spc.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#c9cdf0'), cam: [2.9, 9.4, 8.2], who: [['amma', -1.05, 2.7, 'happy up grin REACH hairc:#cfcfcf', { z: 1.0 }]], items: [{ o: bellyT(2.3), at: [.85, 2.6, .8], pop: 0.10 }, { o: arrow2(.7, '#e01b1b'), at: [-.2, 3.3, 1.1], pop: 1.20, rot: -.5, bob: [.08, 9] }, say('GRANDMA SAID:', 0, 5.65, 0.10, '#2f7fd0', { hide: 1.04 }), say('"NOT WITH THAT BELLY!"', 0, 5.65, 1.08, '#e01b1b')], shake: [1.70] });
}
