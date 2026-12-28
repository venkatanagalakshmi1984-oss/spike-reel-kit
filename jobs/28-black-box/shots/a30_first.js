// Chivariki deenni andarikante mundu tappanisari chesindi: in the end, the first to make it compulsory.
import { Wd, flat, ruleP, say, show } from './bbox.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.6, 8.5], items: [{ o: ruleP(2.5), at: [0, 2.8, .5], pop: 0.73, sway: [.03, 5] }, say('FIRST IN THE WORLD', 0, 5.7, 1.23, '#2f7fd0', { hide: 2.31 }), say('A MUST FOR PLANES', 0, 5.7, 2.35, '#e01b1b')], shake: [2.43] });
}
