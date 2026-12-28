// Chocolate badulu dabbulu iste elaa untundi: what if it gives money instead.
import { Wd, flat, noteS, say, show, vend } from './cash.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.6], items: [{ o: vend(2.7, 'choc', 'happy'), at: [0, 3.05, .4], hide: 1.23 }, { o: vend(2.7, 'cash', 'shout'), at: [0, 3.05, .4], pop: 1.03 }, ...[0, 1, 2].map(i => ({ o: noteS(.85), at: [0, 1.95, .9], pop: 1.43 + i * .12, mv: [[1.43 + i * .12, 1.93 + i * .12, [-1.15 + i * 1.15, 2.15 - (i % 2) * .5, 1.4], 'out']], sway: [.2, 8] })), say('CASH INSTEAD?', 0, 5.75, 1.27, '#e01b1b')], shake: [1.27], f: (t, { I }) => { I[0].g.visible = t < 1.25; I[1].g.visible = t >= 1.25; I[1].g.scale.setScalar(1); } });
}
