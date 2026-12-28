// Anduke building lone pannendu pedda machinelu pettaaru: so 12 big machines are kept in the building.
import { Wd, clamp01, counter, glassS, machP, say, show } from './burjw.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.5, .9, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => glassS(st), cam: [3.0, 9.8, 8.6], items: [{ o: machP(3.3, 'happy'), at: [0, 2.85, .6], pop: 0.70, hop: [.04, 9] }, { o: C, at: [0, 4.65, .9], pop: 1.60 }, say('12 BIG MACHINES', 0, 5.75, 2.23, '#e01b1b')], shake: [1.65], f: t => C.userData.set(String(Math.max(1, Math.round(12 * clamp01((t - 1.60) / .7))))) });
}
