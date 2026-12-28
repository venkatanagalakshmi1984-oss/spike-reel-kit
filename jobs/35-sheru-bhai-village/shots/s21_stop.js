// Raju aduguthunnaadu: Raju jumps in with a stop hand; the boss freezes.
import { Wd, chief, man, mango, move, orchard, palm, say, show } from './people.js';
export async function build({ dur = 1.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { store: [0, -3.8] }), items: [{ o: man('boss', 2.6, 'happy hips/chin - mango'), at: [-.95, 0, .1], mood: [[0.25, 'shock hips/chin - mango']] }, { o: man('chief', 2.5, 'stern stop/side palm stick'), at: [3.5, 0, .8], mv: [[0.02, 0.30, [1.0, 0, .8], 'out']] }, say('STOP!', .4, 5.1, 0.30, '#e01b1b', { z: 1.2 })], shake: [[0.30, .09]], f: move(stage, dur, [.2, 2.9, 8.9], [.1, 2.9, 8.3], [.08, 2.9, 0]) });
}
