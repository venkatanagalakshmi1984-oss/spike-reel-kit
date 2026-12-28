// kothi aduguthondi: the monkey chief jumps in with a stop hand; the boss freezes.
import { Wd, chief, jungle, lion, mango, move, palm, say, show } from './sheru.js';
export async function build({ dur = 1.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { store: [0, -3.8] }), items: [{ o: lion(2.6, 'happy hips/chin - mango'), at: [-.95, 0, .1], mood: [[0.23, 'shock hips/chin - mango']] }, { o: chief(2.25, 'stern stop/side palm stick'), at: [3.4, 0, .9], mv: [[0.01, 0.28, [1.05, 0, .9], 'out']] }, say('STOP!', .5, 5.0, 0.28, '#e01b1b', { z: 1.2 })], shake: [[0.28, .09]], f: move(stage, dur, [.3, 2.8, 8.8], [.1, 2.8, 7.9], [.1, 2.85, 0]) });
}
