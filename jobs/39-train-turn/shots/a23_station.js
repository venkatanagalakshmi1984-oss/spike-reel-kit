// Station lo unnavaallu button nokki maarustaaru: people at the station change it with a button.
import { REACH, Wd, btnP, ctrlS, say, show } from './trn.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const N = btnP(1.7);
  return show(stage, dur, { set: st => ctrlS(st), cam: [2.9, 9.5, 8.3], who: [['boss', -1.0, 2.9, 'happy up smile REACH', { z: 1.1 }]], items: [{ o: N, at: [.75, 2.6, 1.0] }, say('PEOPLE AT THE STATION', 0, 5.7, 0.12, '#2f7fd0', { hide: 1.36 }), say('PRESS A BUTTON', 0, 5.7, 1.40, '#e01b1b')], shake: [1.80], f: t => N.userData.set(t > 1.75 && t < 2.40 ? 1 : 0) });
}
