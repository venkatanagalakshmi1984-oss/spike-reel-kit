// Cheekati padagaane, tick: the sun drops, the moon rises, tick.
import { Wd, flat, moonP, say, show, sunP } from './cctv.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.6, 8.8], items: [{ o: sunP(1.9), at: [-.9, 4.0, .4], mv: [[0.05, 0.60, [-.9, -2, .4], 'in']] }, { o: moonP(1.9), at: [.75, 8, .4], mv: [[0.30, 0.90, [0, 3.4, .4], 'out']] }, say('TICK!', 0, 5.5, 1.20, '#ffd23c')], shake: [[1.22, .08]] });
}
