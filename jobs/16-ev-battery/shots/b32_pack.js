// Paasaina cells ni kalipi pedda pack chestaaru: rows of happy cells jump together into a pack.
import { Wd, cell, flat, pic, rr, say, show } from './ev.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.1, 10, 9], items: [...Array.from({ length: 10 }, (_, i) => ({ o: cell(.68, 'happy', ['#1f9d4d', '#2f7fd0'][i % 2]), at: [(i % 5 - 2) * .76, i < 5 ? 3.95 : 2.55, .5 + (i < 5 ? 0 : .2)], pop: 0.15 + i * .07, hop: [.06, 9] })), { o: pic(1000, 780, 4.0, g => { rr(g, 16, 16, 968, 748, 60, null, '#1c1612', 44); rr(g, 16, 16, 968, 748, 60, null, '#59636b', 22); }), at: [0, 3.25, 1], pop: 1.65 }, say('BIG PACK', 0, 5.75, 1.80, '#1f9d4d')], shake: [1.70] });
}
