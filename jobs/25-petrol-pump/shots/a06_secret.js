// Asalu rahasyam: the real secret.
import { Wd, flat, nozP, say, show } from './pump.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.5, 8.7], items: [{ o: nozP(3.3, 'smug'), at: [0, 2.9, .5], pulse: [.03, 8] }, say('THE SECRET...', 0, 5.6, 0.30, '#ffd23c')] });
}
