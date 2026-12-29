// Pedda odalu lakshala dollarlu kadataayi: big ships pay lakhs of dollars.
import { Wd, billP, say, seaV, shipS, show, watF } from './canal.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => seaV(st, 960), cam: [3.0, 9.6, 8.4], items: [{ o: shipS(3.0, 'sad'), at: [0, 2.6, .5], bob: [.05, 4] }, { o: watF(6, 1.6), at: [0, 1.15, .8] }, ...[0, 1, 2, 3, 4].map(i => ({ o: billP(.8), at: [-1.3 + i * .65, 3.9, .9], pop: 1.13 + i * .12, mv: [[1.43 + i * .12, 2.53 + i * .12, [-1.5 + i * .75, 5.0 - (i % 2) * .5, .9], 'out']], sway: [.2, 7] })), say('BIG SHIPS PAY', 0, 5.8, 0.23, '#2f7fd0', { hide: 1.01 }), say('LAKHS OF DOLLARS!', 0, 5.8, 1.05, '#e01b1b', { z: 1.6 })], shake: [1.13] });
}
