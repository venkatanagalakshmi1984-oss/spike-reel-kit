// Potta peddadi kadaa, signal full: bigger belly, full signal bars.
import { Wd, bars, cir, clamp01, flat, pic, say, show } from './cctv.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const bl = pic(400, 400, 1.35, g => cir(g, 200, 200, 184, '#e8c84a', 20)); const B = bars(1.35, '#3ddc84');
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [2.9, 9.6, 8.7], who: [['babai', -.75, 3.2, [[0, 'happy up tache hips'], [1.20, 'happy smug grin OPEN']], { z: 1.3 }]], items: [{ o: bl, at: [-.75, 1.5, 1.42], pulse: [.05, 8], grow: [0, 0.60, .8, 1.05] }, { o: B, at: [.95, 3.7, 1.2] }, say('SIGNAL FULL!', 0, 5.6, 1.25, '#1f9d4d')], f: t => B.userData.lv(.2 + clamp01((t - .1) / 1.2)), shake: [1.25] });
}
