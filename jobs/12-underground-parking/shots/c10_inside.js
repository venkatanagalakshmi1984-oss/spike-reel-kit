// Adi koodaa bhoomi lopala: the wall lines appear inside the soil.
import { G, Wd, arrow2, clamp01, ground, say, show, slot } from './park.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const L = slot(.3, '#b9bfc5'), R = slot(.3, '#b9bfc5'); scene.add(L, R);
  return show(stage, dur, { set: 'none', cam: [3.2, 10.2, 9.2], items: [{ o: arrow2(1.2), at: [0, 3.2, .4], rot: -1.57, pop: 0.46, bob: [.2, 9] }, say('INSIDE THE GROUND', 0, 6.1, 0.50, '#ffd23c')], f: t => { const d = 3.6 * Wd.ease(clamp01((t - .1) / 1.2)); L.userData.fill(-1.35, G - d, G); R.userData.fill(1.35, G - d, G); } });
}
