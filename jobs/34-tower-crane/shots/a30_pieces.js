// Peddadaanni mukkalu chestaaru: and take the big one to pieces.
import { Wd, faced, flat, say, secP, show, topP } from './crane.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = [[-1.2, 3.9, .3], [0, 4.2, -.2], [1.2, 3.8, .25], [-.75, 2.7, -.3], [.75, 2.6, .2]];
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.6, 8.4], items: [{ o: topP(3.6, 'shout'), at: [0, 3.3, .5], jit: .02, hide: 0.69 }, ...P.map(([x, y, r], i) => ({ o: i === 1 ? faced(secP(1.1), 'sad', .6) : secP(1.05), at: [x, y, .6], rot: r, pop: 0.69, hop: [.08, 7 + i] })), say('BIG ONE IN PIECES!', 0, 5.75, 0.73, '#e01b1b')], shake: [0.73] });
}
