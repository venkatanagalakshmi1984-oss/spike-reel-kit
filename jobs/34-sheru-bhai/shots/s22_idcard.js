// Bhai, ID card ekkada: the chief demands an ID card; the boss searches his pockets and sweats.
import { Wd, chief, idcard, jungle, keys, lion, mango, move, palm, show, talk } from './sheru.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const L = [[0, 'worry hips/side - mango'], [0.60, 'worry chin/side - mango'], [1.00, 'sad tummy/side - mango'], [1.35, 'worry shrug/side - mango']]; return show(stage, dur, { set: s => jungle(s, { store: [0, -3.8] }), items: [{ o: lion(2.6, 'worry hips/side - mango'), at: [-.95, 0, .1], mood: L, sway: [.02, 12] }, { o: chief(2.35, 'stern stop/hips palm keys'), at: [1.05, 0, .9], mood: talk(0.15, 1.55, 'stern stop/hips palm keys', 'talk stop/hips palm keys') }, { o: idcard(1.7), at: [.55, 4.75, 1.1], pop: 0.75, sway: [.05, 7] }], f: move(stage, dur, [.2, 2.9, 8.5], [.08, 2.85, 8.1], [.05, 2.85, 0], [.06, 2.85, 0]) });
}
