// Packet meeda zebra laanti nalla geetalu untaayi: a zebra stands next to the lines on the packet.
import { Wd, biscuit, flat, say, show, zebra } from './barcode.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#dff6d8', '#7cc98a'], cam: [3.1, 9.8, 9], items: [{ o: biscuit(2.2, 'happy', true), at: [0, 4.3, .4], pop: 0.23 }, { o: zebra(2.4), at: [3.8, 2.4, .8], mv: [[1.08, 1.63, [0, 2.4, .8], 'out']], hop: [.06, 9] }, say('SAME DRESS!', 0, 6.05, 1.98, '#1c1612')], shake: [1.98] });
}
