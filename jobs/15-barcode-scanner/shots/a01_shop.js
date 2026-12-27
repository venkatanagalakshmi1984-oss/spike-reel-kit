// Maa amma super market lo biscuit packet pettindi: Amma puts a biscuit packet on the counter.
import { REACH, Wd, biscuit, say, shop, show, till } from './barcode.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st), cam: [2.9, 9.9, 9.1], who: [['amma', -1.2, 3.0, [[0, 'happy up grin REACH'], [2.15, 'happy smug smile hips']], { z: 1.3 }]], items: [{ o: till(2.1, 'HELLO', 'happy'), at: [1.15, 2.5, .5] }, { o: biscuit(1.1), at: [-.3, 2.9, 1.8], pop: 1.50, mv: [[1.70, 2.10, [-.12, 2.0, 1.4], 'in']] }, say('SUPERMARKET', 0, 5.75, 0.66, '#1f9d4d')], shake: [2.10] });
}
