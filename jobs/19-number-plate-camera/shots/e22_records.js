// Aa number ni vaahanaala recordulato polustundi: the plate is compared with a cupboard of vehicle records.
import { Wd, flat, line, pic, plateP, recordsB, rr, say, show } from './plate.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9f0ff', '#8fc6ea'], cam: [3.0, 9.8, 8.9], items: [{ o: recordsB(1.9), at: [.95, 3.4, .3] }, { o: plateP(1.7, 'calm'), at: [-.95, 3.3, .8], pop: 0.27 }, ...[0, 1, 2].map(i => ({ o: pic(500, 340, .9, g => { rr(g, 14, 14, 472, 312, 20, '#fff8e0', '#1c1612', 20); for (const y of [100, 170, 240]) line(g, [[70, y], [430, y]], '#b9c0c6', 22); }), at: [1, 3.9, .9 + i * .03], pop: 1.17 + i * .25, mv: [[1.22 + i * .25, 1.52 + i * .25, [-.95 + i * .1, 4.65 + i * .12, .9 + i * .03], 'out']] })), say('CAR RECORDS', 0, 5.95, 1.67, '#2f7fd0')] });
}
