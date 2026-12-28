// Irene ne naaku choopistundi: Irene herself will show me.
import { REACH, Wd, flat, photoK, say, show } from './holmes.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [2.9, 9.6, 8.5], who: [['irene', -.8, 3.1, [[0, 'dot up flat'], [0.93, 'wide up open REACH']], { z: 1.0 }]], items: [{ o: photoK(1.6), at: [.78, 3.6, .8], pop: 0.63, pulse: [.04, 8] }, say('SHE WILL SHOW ME!', 0, 5.6, 0.93, '#ffd23c')], shake: [0.98] });
}
