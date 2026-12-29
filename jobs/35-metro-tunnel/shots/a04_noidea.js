// Baabai ki teliyane teliyadu: Baabai has no idea.
import { Wd, homeS, say, show, sleepB, zzz } from './metro.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.8, 8.9, 7.8], items: [{ o: sleepB(3.6), at: [0, 2.7, .6], jit: .03 }, { o: zzz(1.2), at: [1.0, 4.4, .9], bob: [.1, 6] }, say('HE HAS NO IDEA!', 0, 5.4, 0.54, '#e01b1b')] });
}
