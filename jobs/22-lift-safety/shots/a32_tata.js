// Idi vinna taatayya dhairyamgaa lift ekkaadu: brave Taatayya gets into the lift.
import { TATA, Wd, liftS, say, show } from './lift.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => liftS(st, '0'), cam: [2.9, 9.8, 8.8], who: [['tata', 0, 3.2, [[0, 'happy up - wave'], [1.33, 'happy smug - hips']], { z: 1.2, mv: [] }]], items: [say('BRAVE TATA!', 0, 4.7, 1.30, '#8338ec')] });
}
