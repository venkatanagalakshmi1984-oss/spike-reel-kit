// Oda metlu ekkutundaa, ekkutundi: does a ship climb stairs, yes it does.
import { Wd, say, seaV, shipS, show, stairP } from './canal.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => seaV(st, 1010), cam: [3.0, 9.8, 8.6], items: [{ o: stairP(2.7, 5), at: [.4, 2.6, .5] }, { o: shipS(1.7, 'happy'), at: [-1.1, 2.35, .8], mv: [[1.50, 2.40, [-.05, 3.6, .8]]], hop: [.08, 9] }, say('CAN SHIPS CLIMB STAIRS?', 0, 5.8, 0.30, '#2f7fd0', { hide: 1.60 }), say('YES, THEY DO!', 0, 5.8, 1.65, '#e01b1b')], shake: [1.70] });
}
