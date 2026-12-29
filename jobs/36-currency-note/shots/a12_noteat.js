// Kaani idi tinadaaniki kaadu: but this is not for eating.
import { REACH, Wd, dosaP, homeS, redX, say, show } from './note.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.3], who: [['babai', -1.0, 3.0, 'dot worried open REACH', { z: 1.0 }]], items: [{ o: dosaP(2.0), at: [.75, 2.8, .8] }, { o: redX(1.6), at: [.7, 2.9, 1.2], pop: 0.60 }, say('NOT FOR EATING!', 0, 5.6, 0.58, '#e01b1b')], shake: [0.65] });
}
