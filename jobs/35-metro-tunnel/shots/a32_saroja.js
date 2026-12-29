// Sarojaa, pani modalupettu: Saroja, start the work.
import { Wd, say, show, tbmS, tubeS } from './metro.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(3.35, 'happy', { name: 'SAROJA' });
  return show(stage, dur, { set: st => tubeS(st), cam: [2.9, 9.6, 8.4], who: [['engineer', -1.2, 2.4, 'happy up shout UP', { z: 1.2 }]], items: [{ o: M, at: [0, 3.5, .5], jit: .02 }, say('SAROJA, START WORK!', 0, 5.65, 0.07, '#e01b1b')], f: t => M.userData.turn(t > 0.83 ? t * 6 : 0), shake: [1.03] });
}
