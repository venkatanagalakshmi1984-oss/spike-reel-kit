// Nannu evaru choostaaru anukunnaadu: he eats proudly; behind him a camera is watching.
import { WHO, Wd, camSide, dark, laddu, say, show } from './cctv.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.8, 9], who: [['babai', -.55, 3.1, 'happy smug grin OPEN', { z: 1.6, bob: .1, f: 9 }]], items: [{ o: laddu(.55), at: [-1.44, 2.18, 1.7], hop: [.05, 9] }, { o: laddu(.55), at: [.34, 2.18, 1.7], hop: [.05, 9] }, { o: camSide(1.9, 'smug', true), at: [3.6, 4.7, .3], mv: [[0.80, 1.20, [1.15, 4.7, .3], 'out']] }, say('WHO WILL SEE ME?', 0, 5.85, 0.40, '#ffd23c')], shake: [1.20] });
}
