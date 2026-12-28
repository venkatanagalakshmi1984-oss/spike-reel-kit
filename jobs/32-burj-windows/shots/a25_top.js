// Annitikante paina manushulu taallu kattukuni digutoo tudustaaru: at the very top, people clean while hanging on ropes.
import { REACH, TOP, Wd, cable, say, show, skyS, spireP } from './burjw.js';
export async function build({ dur = 3.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.8, 8.6], who: [['worker', -1.05, 1.5, 'happy up smile REACH', { z: 1.1, y: 3.3, bob: 0, jit: 0 }], ['engineer', 1.05, 1.5, 'happy up grin wave', { z: 1.1, y: 2.4, bob: 0 }]], items: [{ o: spireP(1.8, 5.2), at: [0, 2.6, .4] }, { o: cable(5, .06), at: [-1.05, 6.05, .8] }, { o: cable(5, .06), at: [1.05, 5.15, .8] }, say('AT THE VERY TOP', 0, 5.95, 0.40, '#2f7fd0', { hide: 2.20, z: 1.7 }), say('ON ROPES!', 0, 5.95, 2.25, '#e01b1b', { z: 1.7 })], f: (t, { A }) => A.forEach((a, i) => { a.a.card.position.y = [3.3, 2.4][i] - .22 * (t - 0.10) + .05 * Math.sin(t * 5 + i); }) });
}
