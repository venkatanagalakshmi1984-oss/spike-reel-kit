// Manta lekundaa vedi ekkadi nunchi vachindi: where did the heat come from without a flame.
import { Wd, kitS, mark, micro, pop, say, show } from './micro.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => kitS(st), cam: [2.9, 9.8, 8.8], who: [['pinni', -1.0, 2.8, 'wide up open THINK shirt:#ffb703', { z: 1.2 }]], items: [{ o: micro(2.2, 'smug', true), at: [.8, 2.5, .4] }, ...[0, 1, 2].map(i => ({ o: mark('?', .7), at: [-.2 + i * .6, 4.35 + (i % 2) * .3, 1.0], pop: 1.07 + i * .15, sway: [.15, 7] })), say('WHERE IS THE HEAT?', 0, 5.8, 1.07, '#e01b1b')] });
}
