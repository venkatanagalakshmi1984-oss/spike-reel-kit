// Erupu pasupu aakupacha: red, yellow, green step out one by one.
import { Wd, bulb3, flat, show } from './sprink.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#f1f4f8', '#c3cfdd'], cam: [3.0, 9.6, 8.9], items: [['#e01b1b', -1.15, 0.07], ['#ffd23c', 0, 0.67], ['#1f9d4d', 1.15, 1.35]].map(([c, x, p], i) => ({ o: bulb3(.95, c, ['happy', 'smug', 'calm'][i]), at: [x, 3.2, .3], pop: p, hop: [.1, 8 + i] })) });
}
