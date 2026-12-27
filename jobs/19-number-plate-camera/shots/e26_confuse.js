// Camera ki confusion, meeku fine: the camera gets dizzy; the driver gets a fine.
import { HOLD, Wd, camP, flat, phoneF, pic, say, show, txt } from './plate.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd98a', '#ff8a5c'], cam: [2.9, 9.6, 8.8], who: [['guy', 1.0, 2.8, [[0, 'happy smug grin hips'], [1.38, 'shock worried open HOLD +sweat']], { z: 1.4 }]], items: [{ o: camP(1.9, 'worry'), at: [-.85, 3.7, .6], sway: [.25, 6] }, ...[0, 1, 2].map(i => ({ o: pic(300, 300, .5, g => txt(g, '?', 150, 150, 260, '#e01b1b', 280, '#fff')), at: [-1.5 + i * .65, 4.55 + (i % 2) * .15, 1], pop: 0.58 + i * .1, sway: [.3, 7] })), { o: phoneF(.8), at: [.1, 2.55, 1.7], pop: 1.38 }, say('FINE FOR YOU!', 0, 5.75, 1.71, '#e01b1b')], shake: [1.73] });
}
