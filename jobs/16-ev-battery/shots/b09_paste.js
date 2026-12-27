// Mundu nallati paste kaluputaaru: thick black paste is stirred in a drum.
import { Wd, factory, mixPot, say, show } from './ev.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const p = mixPot(3.4);
  return show(stage, dur, { set: 'factory', cam: [3.1, 10, 9], items: [{ o: p, at: [0, 2.9, .3], sway: [.02, 14] }, say('BLACK PASTE', 0, 5.9, 0.70, '#1c1612')], f: t => p.userData.stir(t) });
}
