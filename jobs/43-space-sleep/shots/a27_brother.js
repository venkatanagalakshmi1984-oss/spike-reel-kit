// Idi vinna maa tammudu bag sardesaadu: my younger brother packed his bag.
import { Wd, homeS, say, show, suitC } from './spc.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.2], who: [['guy', -.95, 2.4, 'happy up grin UP', { z: 1.0 }]], items: [{ o: suitC(1.8), at: [.8, 2.9, .9], pop: 1.18, hop: [.05, 8] }, say('LITTLE BROTHER...', 0, 5.6, 0.30, '#2f7fd0', { hide: 1.14 }), say('PACKED HIS BAG!', 0, 5.6, 1.18, '#e01b1b')] });
}
