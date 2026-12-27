// Ginjalani pagalagotti: a hammer cracks the beans.
import { Wd, bean, factory, hammer, husk, say, show } from './choco.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [3.0, 9.6, 8.8], items: [{ o: bean(1.1, 'worry', '#5a2f18'), at: [-.2, 2.4, .6], hide: 0.67 }, ...[0, 1, 2, 3, 4].map(i => ({ o: husk(.5), at: [-.2, 2.5, .8], pop: 0.67, mv: [[0.67, 1.07, [(i - 2) * .75, 2.2 + (i % 2) * .7, .8], 'out']], rot: i })), { o: hammer(1.9), rot: Math.PI, at: [.3, 5.1, 1], mv: [[0.47, 0.67, [-.15, 3.6, 1], 'in'], [0.77, 1.07, [.2, 4.7, 1], 'out']] }, say('CRACK!', 0, 6.05, 0.69, '#ffd23c')], shake: [[0.67, .12]] });
}
