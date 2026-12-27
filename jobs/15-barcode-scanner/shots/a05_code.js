// Ade barcode: a huge barcode drops in.
import { Wd, bigCode, flat, say, show } from './barcode.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.1, 9.4, 8.6], items: [{ o: bigCode(3.5), at: [0, 3.4, .4], pop: 0.07 }, say('BARCODE', 0, 5.65, 0.37, '#e01b1b')], shake: [[0.17, .08]] });
}
