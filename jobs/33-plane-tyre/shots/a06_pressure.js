// Mundu gaali sangati car tyre kante daadaapu aaru retlu ekkuva ottidi: first the air, about six times the pressure of a car tyre.
import { Wd, carTy, clamp01, flat, gasP, meterP, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 4.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const A = meterP(1.4, 'AIR'), B = meterP(1.8, 'AIR');
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.8, 8.6], items: [{ o: gasP('AIR', '#6f8296', 2.4), at: [0, 3.0, .6], pop: 0.37, hide: 1.40, hop: [.06, 8] }, { o: carTy(1.2), at: [-1.0, 1.95, .5], pop: 1.42 }, { o: A, at: [-1.0, 3.75, .5], pop: 1.52 }, { o: tyreGuy(1.7, 'new', 'smug'), at: [.85, 2.1, .5], pop: 2.07 }, { o: B, at: [.85, 4.0, .5], pop: 2.17 }, say('FIRST, THE AIR', 0, 5.75, 0.49, '#2f7fd0', { hide: 3.02 }), say('6 TIMES THE PRESSURE', 0, 5.75, 3.07, '#e01b1b')], shake: [4.12], f: t => { A.userData.lv(.14 * clamp01((t - 1.77) / .4)); B.userData.lv(.92 * clamp01((t - 2.67) / 1.2) + (t > 3.87 ? .015 * Math.sin(t * 40) : 0)); } });
}
