// Photo akkade: the photo is right there.
import { Wd, arrow2, flat, photoK, say, show } from './holmes.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [2.9, 9.2, 8.2], items: [{ o: photoK(2.3), at: [.3, 3.35, .6], pop: 0.09, pulse: [.03, 10] }, { o: arrow2(.85, '#ff4040'), at: [-1.08, 3.4, 1.2], pop: 0.69, hop: [.08, 10] }, say('THERE IT IS!', 0, 5.55, 0.69, '#1f9d4d')], shake: [0.13] });
}
