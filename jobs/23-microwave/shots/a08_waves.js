// Kantiki kanipinchani tarangaalu pamputundi: it sends waves we cannot see.
import { Wd, flat, magP, pop, say, show, waveP } from './micro.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const W = [0, 1, 2].map(i => ({ o: waveP(1.2, 'happy'), at: [-.4, 3.3 + (i - 1) * .9, .7], pop: 0.53 + i * .15, mv: [[0.53 + i * .15, 1.83 + i * .15, [1.25, 3.3 + (i - 1) * .9, .7]]], bob: [.06, 12] }));
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.8, 8.7], items: [{ o: magP(1.5, 'happy'), at: [-1.1, 3.3, .5] }, ...W, say('INVISIBLE WAVES', 0, 5.75, 0.53, '#ffd23c')] });
}
