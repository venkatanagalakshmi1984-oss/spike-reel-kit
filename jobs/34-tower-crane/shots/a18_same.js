// Geeta maatram akkade undi: but the line stays in the same place.
import { Wd, flat, marksP, say, show } from './crane.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9c4', '#f4b469'], cam: [2.9, 9.2, 8.2], who: [['guy', -.85, 2.8, 'dot worried sad hips', { z: 1.1 }]], items: [{ o: marksP(1.7, true), at: [.8, 2.6, .5] }, say('STILL THE SAME LINE...', 0, 5.6, 0.47, '#e01b1b')], shake: [1.07] });
}
