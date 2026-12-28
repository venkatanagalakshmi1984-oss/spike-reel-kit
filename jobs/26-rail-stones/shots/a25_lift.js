// Adi pattaalani konchem paiki etti: it lifts the rails a little.
import { Wd, arrow2, flat, say, show, sleeperP, stoneS } from './rail.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.6, 8.6], items: [...Array.from({ length: 14 }, (_, i) => ({ o: stoneS(.78, i + 2), at: [-1.7 + (i % 7) * .57, 1.95 - Math.floor(i / 7) * .5, .4 + (i > 6 ? .1 : 0)] })), { o: sleeperP(3.4, 'happy'), at: [0, 2.6, .6], mv: [[1.13, 2.03, [0, 3.3, .6]]] }, ...[-1.1, 1.1].map(x => ({ o: arrow2(.8, '#1f9d4d'), at: [x, 4.5, .9], rot: Math.PI / 2, pop: 1.23, bob: [.1, 9] })), say('LIFTS THE TRACK', 0, 5.7, 1.13, '#2f7fd0')] });
}
