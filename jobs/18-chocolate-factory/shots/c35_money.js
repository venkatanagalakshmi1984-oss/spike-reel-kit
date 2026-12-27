// Ee cocoa ginjalane dabbulaa vaadevaaru: beans are paid for a big tomato like coins.
import { REACH, Wd, bean, desert, say, show } from './choco.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'desert', cam: [2.9, 9.8, 8.9], who: [['guy', -1.15, 2.7, 'happy up grin PUSH shirt:#e07b30', { z: 1.4 }], ['farmer', 1.2, 2.7, 'happy up grin REACH', { z: 1.3 }]], items: [...[0, 1, 2].map(i => ({ o: bean(.5, i === 1 ? 'happy' : null), at: [-.75, 3.2, 1.7], pop: 0.13 + i * .15, mv: [[0.43 + i * .2, 0.93 + i * .2, [.35 + i * .2, 3.1 + i * .3, 1.7], 'out']] })), say('BEANS = MONEY', 0, 5.6, 1.18, '#ffd23c')] });
}
