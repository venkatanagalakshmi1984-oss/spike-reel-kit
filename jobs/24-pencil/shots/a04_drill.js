// Chekkaki randhram chesi pettaaraa kaadu: did they drill a hole in the wood, no.
import { Wd, drillP, flat, line, pic, say, show, slatS } from './pencil.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#f0a04a'], cam: [3.0, 9.8, 8.7], items: [{ o: slatS(2.3, 'worry'), at: [-.75, 3.0, .4], jit: .012 }, { o: drillP(1.7), at: [1.6, 3.15, .8], mv: [[0.47, 1.07, [1.05, 3.15, .8]]], jit: .02 }, { o: pic(400, 400, 2.3, g => { for (const [k, c] of [[90, '#fff'], [56, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [0, 3.1, 1.1], pop: 2.50 }, say('DRILLED A HOLE?', 0, 5.7, 0.61, '#2f7fd0', { hide: 2.47 }), say('NO!', 0, 5.7, 2.51, '#e01b1b')], shake: [2.52] });
}
