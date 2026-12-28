// Daanni ekkuvagaa vimaanam toka daggara pedataaru: it is mostly kept near the tail.
import { Wd, arrow2, bbP, jetP, ring, say, show, skyS } from './bbox.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.5], items: [{ o: jetP(3.7, 'happy'), at: [0, 3.1, .5], bob: [.06, 4] }, { o: bbP(.62, 'none'), at: [-1.1, 3.12, .8], pop: 1.81 }, { o: ring(1.2), at: [-1.1, 3.1, .9], pop: 1.93, pulse: [.06, 9] }, { o: arrow2(.8, '#e01b1b'), at: [-1.1, 2.0, .9], rot: Math.PI / 2, pop: 2.03, bob: [.1, 9] }, say('NEAR THE TAIL', 0, 5.7, 1.81, '#e01b1b')], shake: [1.88] });
}
