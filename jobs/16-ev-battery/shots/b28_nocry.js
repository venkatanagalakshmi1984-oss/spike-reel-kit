// Akkada edavadam koodaa nishedham: a no-crying sign; the worker wipes a tear in a hurry.
import { Wd, cryFace, factory, flat, noSign, say, show } from './ev.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['factory', '#f4ead2'], cam: [3.0, 9.8, 9], who: [['worker', -1.1, 3.1, [[0, 'wide worried wavy PRAY +sweat'], [1.30, 'shock worried flat UP +sweat']], { z: 1.5 }]], items: [{ o: noSign(2.0, cryFace), at: [.85, 3.6, .8], pop: 0.70 }, say('NO CRYING!', 0, 5.6, 1.20, '#e01b1b')], shake: [0.75] });
}
