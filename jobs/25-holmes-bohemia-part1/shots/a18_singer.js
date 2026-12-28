// Okappudu Irene ane singer ni ishtapadi: once he liked a singer called Irene.
import { Wd, heart, say, show, theatre, tune } from './holmes.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => theatre(st), cam: [2.9, 9.8, 8.8], who: [['irene', .75, 3.2, [[0, 'happy up open OPEN'], [0.77, 'happy up smile OPEN'], [1.27, 'happy up open OPEN']], { z: .8 }], ['king', -1.15, 2.6, 'happy up grin PRAY', { z: 1.6 }]], items: [...[[-.2, 4.5, '#ffd23c'], [1.4, 4.7, '#ff8fb5'], [-1.4, 4.7, '#7ec8f0']].map(([x, y, c], i) => ({ o: tune(.62, c), at: [x, y, 1.0], bob: [.18, 5], pop: 0.27 + i * .15 })), { o: heart(.6), at: [-1.15, 3.35, 1.7], pop: 1.49, pulse: [.12, 9] }, say('IRENE, THE SINGER', 0, 5.75, 0.57, '#8338ec')] });
}
