// Jebulo chocolate bank: a pocket full of beans jingles.
import { Wd, bean, flat, pocket, say, show } from './choco.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.7], items: [...[-.8, -.3, .3, .8].map((x, i) => ({ o: bean(.75, 'happy'), at: [x, 3.75 + (i % 2) * .2, .3], hop: [.15, 8 + i] })), { o: pocket(2.9), at: [0, 2.75, .7] }, say('CHOCOLATE BANK', 0, 5.7, 0.72, '#e01b1b')], shake: [1.07] });
}
