// Naayanamma andi meesam talakindulugaa undi: grandmother says, your moustache is upside down.
import { HOLD, Wd, clamp01, flat, say, show, tacheP, yard } from './holmes.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.6, 8.5], who: [['avva', -.95, 3.0, [[0, 'half flat flat hips'], [1.69, 'half angry open point'], [2.83, 'half smug smirk hips']], { z: 1.1 }], ['tatam', 1.0, 3.1, [[0, 'dot smug - hips'], [2.17, 'shock worried - HOLD +sweat']], { z: 1.2 }]], items: [{ o: tacheP(1.7), at: [.1, 4.45, 1.0], pop: 1.71, rot: Math.PI, sway: [.06, 9] }, say('UPSIDE DOWN!', 0, 5.65, 2.17, '#e01b1b')], f: (t, { I }) => { I[0].g.rotation.z += Math.PI * Wd.ease(clamp01((t - 2.48) / .35)); }, shake: [2.23] });
}
