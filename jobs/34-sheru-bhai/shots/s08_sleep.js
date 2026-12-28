// adi nidrapoyindi: at night the guard sleeps; the monkey walks past with the mangoes.
import { Wd, elephant, jungle, mask, monkey, move, sack, show, zzz } from './sheru.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { night: true, store: [0, -3.8] }), items: [{ o: elephant(2.7, 'sleepy tummy/tummy', { sit: true }), at: [-.85, 0, .2], pulse: [.018, 5] }, { o: monkey(2.0, 'laugh side/up sack -', { mask: true }), at: [3.2, 0, .9], mv: [[0.37, 1.17, [1.25, 0, .9], 'out']], hop: [.13, 12] }, ...[0, 1, 2].map(i => ({ o: zzz(.5 + i * .16), at: [.1 + i * .42, 3.7 + i * .55, .9], pop: 0.37 + i * .22, bob: [.07, 5] }))], f: move(stage, dur, [0, 2.8, 8.6], [.05, 2.75, 8.3], [0, 2.75, 0]) });
}
