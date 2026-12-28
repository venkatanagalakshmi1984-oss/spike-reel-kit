// Muppai aaru mandi pai nunchi kinda varaku tudustaaru: 36 people clean from the top to the bottom.
import { TOP, Wd, arrow2, glassS, pplG, say, show } from './burjw.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => glassS(st), cam: [3.0, 9.8, 8.6], items: [{ o: pplG(3.6), at: [0, 3.4, .6], pop: 0.17, hop: [.04, 9] }, { o: arrow2(1.3, '#1f9d4d'), at: [0, 2.0, 1.0], rot: -Math.PI / 2, pop: 1.32, bob: [.14, 8] }, say('36 PEOPLE', 0, 5.75, 0.61, '#e01b1b', { hide: 1.27 }), say('TOP TO BOTTOM', 0, 5.75, 1.32, '#2f7fd0')] });
}
