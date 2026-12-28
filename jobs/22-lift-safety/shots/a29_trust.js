// Idee nammakam ante: that is what trust means.
import { Wd, flat, say, show, starP, toph } from './lift.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [2.9, 9.4, 8.4], who: [['boss', 0, 3.2, 'happy up grin wave shirt:#4a4f57', { z: 1.2, bob: .1 }]], items: [{ o: toph(1.05), at: [0, 3.2, 1.5], hop: [.1, 9] }, ...[[-1.35, 4.2], [1.35, 4.3], [-1.4, 2.4], [1.4, 2.5]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .8], pop: 0.17 + i * .08, spin: 1.5 })), say('THAT IS TRUST!', 0, 5.6, 0.39, '#e01b1b')] });
}
