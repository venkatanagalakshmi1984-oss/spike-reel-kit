// Ade aa poga: that is the smoke.
import { Wd, runS, say, show, smokeP } from './ptyre.js';
export async function build({ dur = 0.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.3, 8.4], items: [{ o: smokeP(2.9, 'smug'), at: [0, 2.9, .6], pop: 0.02, hop: [.06, 8] }, say('THAT IS ME!', 0, 5.6, 0.17, '#e01b1b')] });
}
