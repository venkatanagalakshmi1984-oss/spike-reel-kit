// Idi vinna taatayya vantintlo oka recorder pettaadu: Taatayya puts a recorder in the kitchen.
import { REACH, Wd, deskP, homeS, recP, say, show } from './bbox.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#fff0cf'), cam: [2.9, 9.7, 8.6], who: [['tata', -.8, 3.1, [[0, 'happy up - REACH'], [2.10, 'happy smug - ONE']], { z: 1.1 }]], items: [{ o: deskP(2.2), at: [1.0, .75, 1.0] }, { o: recP(1.3, 'smug'), at: [2.6, 3.4, 1.2], mv: [[1.40, 2.10, [1.0, 1.62, 1.2]]] }, say('SPY IN THE KITCHEN', 0, 5.7, 2.02, '#8338ec')], shake: [2.15] });
}
