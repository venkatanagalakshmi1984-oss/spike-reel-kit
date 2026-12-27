// Teesuko baabu: the white bar hands the light back.
import { Wd, arcade, barGuy, flat, gun, say, show } from './barcode.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#9fd8ff', '#4a7fd0'], cam: [3.1, 9.0, 8.4], items: [{ o: barGuy(false, 2.0, 4.6, 'happy'), at: [.85, 2.75, .4], hop: [.06, 9] }, { o: arcade(1.05), at: [.1, 3.0, 1.2], mv: [[0.33, 0.93, [-1.1, 3.4, 1.4], 'out']], pulse: [.08, 12] }, { o: gun(1.3, 'happy', 1), at: [-1.3, 4.6, .7] }, say('TAKE IT BACK!', 0, 5.75, 0.13, '#1f9d4d')] });
}
