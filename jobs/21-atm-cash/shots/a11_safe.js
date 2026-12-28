// Lopala oka balamaina inapa pette: a strong iron safe is inside.
import { Wd, flat, safeP, say, show } from './cash.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.6, 8.6], items: [{ o: safeP(3.2, 'smug'), at: [0, 3.0, .4], pop: 0.87 }, say('LOOK INSIDE...', 0, 5.75, 0.27, '#ffd23c', { hide: 1.07 }), say('STRONG IRON SAFE', 0, 5.75, 1.13, '#e01b1b')], shake: [[0.97, .1]] });
}
