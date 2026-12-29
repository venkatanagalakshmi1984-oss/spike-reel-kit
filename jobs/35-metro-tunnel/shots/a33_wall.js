// Chivariki avatali goda pagalagottukuni bayatiki vastundi: at last it breaks the wall on the other side and comes out.
import { Wd, brickW, crackP, say, show, tbmF, tubeS } from './metro.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmF(2.9, 'happy');
  return show(stage, dur, { set: st => tubeS(st), cam: [3.0, 9.6, 8.3], items: [{ o: M, at: [0, 3.05, -.6], mv: [[2.37, 2.97, [0, 3.05, 1.0], 'out']], pop: 2.27 }, { o: brickW(6, 7), at: [0, 3.2, .3], hide: 2.27 }, { o: brickW(6, 7, true), at: [0, 3.2, .3], pop: 2.27 }, { o: crackP(2.6), at: [0, 3.05, .5], pop: 1.27, hide: 2.27 }, say('AT LAST...', 0, 5.7, 0.17, '#2f7fd0', { hide: 1.57 }), say('IT BREAKS THE WALL!', 0, 5.7, 1.62, '#e01b1b')], f: (t, { I }) => { if (t > 2.27) { I[0].g.scale.setScalar(1); I[2].g.scale.setScalar(1); } M.userData.turn(-t * 5); }, shake: [1.32, 1.77, 2.27] });
}
