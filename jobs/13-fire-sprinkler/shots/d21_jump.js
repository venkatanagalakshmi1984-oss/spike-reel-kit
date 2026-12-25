// Ante, Addam poyindi, neellu dookaayi: the drops jump down one after another, cheering.
import { ROOF, Wd, drop, flow, head, office, say, show } from './sprink.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage, '#cfe0ea', false); const f = flow(scene, 60, '#58b9f5', .09, .3);
  return show(stage, dur, { set: 'none', cam: [3.3, 10, 9], items: [{ o: head(1.6, { broken: true }), at: [0, ROOF + .2, .3] }, ...[0, 1, 2, 3, 4, 5].map(i => ({ o: drop(.95, i % 2 ? 'happy' : 'shout'), at: [0, 5.2, .6 + i * .05], pop: 1.91 + i * .15 - .25, mv: [[1.91 + i * .15 - .2, 1.91 + i * .15 + .5, [[-1.4, 1.4, -.7, .7, -1.2, 1.1][i], [2.6, 2.6, 1.7, 1.7, 3.8, 3.8][i], .6 + i * .05], 'out']] })), say('GLASS GONE', 0, 3.6, 0.75, '#ffffff', { hide: 1.80 }), say('WHEEE!', 0, 3.0, 2.15, '#2f7fd0', { z: 1.2, w: 2.2 })], f: t => f(t, t > 1.80 ? 1 : 0, [0, 5.0, .4], [0, .5, .5], 0, .3, 1.4) });
}
