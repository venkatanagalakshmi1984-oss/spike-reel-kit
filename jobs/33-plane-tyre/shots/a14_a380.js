// A three eighty ane pedda vimaanaaniki iravai rendu: the big A380 has twenty two.
import { Wd, bigF, clamp01, counter, runS, say, show } from './ptyre.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.9, .85, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.7, 8.5], items: [{ o: bigF(3.9, 'happy'), at: [0, 3.2, .5], pop: 0.07 }, { o: C, at: [0, 4.75, .9], pop: 2.32 }, say('THE BIG A380', 0, 5.8, 0.27, '#2f7fd0', { hide: 2.32, z: 1.6 }), say('22 TYRES!', 0, 5.8, 2.37, '#e01b1b', { z: 1.6 })], shake: [2.77], f: t => C.userData.set(String(Math.round(22 * clamp01((t - 2.32) / .5)))) });
}
