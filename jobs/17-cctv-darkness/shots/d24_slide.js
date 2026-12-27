// Filter pakkaki jarugutundi: the filter slides away; light reaches the chip.
import { Wd, chipS, flat, glassF, radio, say, show } from './cctv.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio(scene, 5, '#ff3b6b');
  return show(stage, dur, { set: ['flat', '#3a4a8a', '#141a33'], cam: [3.0, 9.6, 8.8], items: [{ o: chipS(1.7, 'happy'), at: [1.1, 2.9, .4], pulse: [.03, 12] }, { o: glassF(1.3), at: [-.25, 3.0, .9], mv: [[0.15, 0.65, [-.25, 4.55, .9], 'out']], sway: [.03, 8] }, say('MOVES ASIDE', 0, 6.05, 0.70, '#ffd23c', { w: 2.9 })], f: t => r(t, 1, [-2.4, 2.9, .7], [t > 0.40 ? .7 : -.7, 2.9, .7], .5, .9, 1.2) });
}
