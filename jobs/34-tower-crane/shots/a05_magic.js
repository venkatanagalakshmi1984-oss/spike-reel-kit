// Acham magic laagaa: just like magic.
import { Wd, flat, say, show, starP, topP, toph } from './crane.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.6, 8.5], items: [{ o: topP(3.4, 'smug'), at: [0, 3.0, .5], hop: [.08, 8] }, { o: toph(1.0), at: [0, 3.78, .8], pop: 0.27, hop: [.08, 8] }, ...[[-1.5, 4.6], [1.5, 4.5], [-1.4, 2.0], [1.4, 2.1]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .8], pop: 0.37 + i * .1, spin: 1.6 })), say('LIKE MAGIC!', 0, 5.7, 0.53, '#ffd23c')], shake: [0.57] });
}
