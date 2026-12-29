// Ante vela kilometerlu ekkuva: that is thousands of kilometres more.
import { Wd, counter, say, seaV, shipS, show, watF } from './canal.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.8, 1.1, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => seaV(st, 960, true), cam: [3.0, 9.7, 8.5], items: [{ o: shipS(2.9, 'sleepy'), at: [0, 2.55, .5], bob: [.06, 4] }, { o: watF(6, 1.6), at: [0, 1.15, .8] }, { o: C, at: [0, 4.4, .8], pop: 0.73 }, say('THOUSANDS OF km MORE!', 0, 5.75, 1.17, '#e01b1b')], f: t => C.userData.set('+1000s') });
}
