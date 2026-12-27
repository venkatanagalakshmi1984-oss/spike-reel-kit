// Idi vinna taatayya bank lo chocolate deposit chesaadu: Taatayya puts a chocolate on the bank counter.
import { CHOC, Wd, bankP, bar, flat, say, show } from './choco.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9f0ff', '#8fc6ea'], cam: [2.9, 9.8, 9.1], who: [['tata', -.75, 2.9, [[0, 'happy smug - hips'], [1.97, 'happy up - PUSH']], { z: .9 }]], items: [{ o: bankP(3.9), at: [0, 3.6, -.6] }, { o: bar(1.0, 'worry', CHOC, false, false), at: [.75, 2.75, 1.5], pop: 2.02 }, say('BANK DEPOSIT', 0, 5.95, 2.47, '#1f9d4d')], shake: [2.52] });
}
