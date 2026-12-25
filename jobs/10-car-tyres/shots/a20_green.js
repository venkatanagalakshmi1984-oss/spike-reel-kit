// Ippudu vachindi green tyre: curtains of light, the raw tyre is presented.
import { Wd, burst, flat, limbsOn, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 70, '#3ddc84', .09);
  return show(stage, dur, { set: ['flat', '#e6ffd9', '#58c06a'], cam: [3.2, 10, 9], items: [{ o: limbsOn(tyreGuy(2.7, 'smooth', 'happy'), 2.7), at: [0, 2.9, .4], pop: 0.30, hop: [.12, 7] }, say('GREEN TYRE', 0, 5.7, 0.90, '#1f9d4d')], f: t => b(t, 0.95, [0, 4, 1], 3) });
}
