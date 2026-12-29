// Dosela pindi laagaa: like dosa batter.
import { REACH, Wd, dosaP, homeS, say, show } from './note.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], who: [['amma', -1.1, 2.9, 'happy up grin REACH', { z: 1.0 }]], items: [{ o: dosaP(2.3), at: [.65, 2.8, .9], pop: 0.08 }, say('LIKE DOSA BATTER!', 0, 5.65, 0.23, '#e01b1b')] });
}
