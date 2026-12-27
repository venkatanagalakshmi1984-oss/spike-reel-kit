// Avunu, mana idli pindi laage: Amma's idli batter overflows happily next to the beans.
import { REACH, Wd, room, say, show, vat } from './choco.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], who: [['amma', -1.15, 2.8, 'happy up grin REACH', { z: 1.3 }]], items: [{ o: vat(2.0, '#fffaf0', 'IDLI'), at: [.8, 3.0, 1.4], pulse: [.04, 7] }, say('LIKE IDLI BATTER', 0, 5.6, 0.72, '#1f9d4d')] });
}
