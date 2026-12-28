// Bhai, ID card ekkada: Raju demands an ID card; the boss searches his pockets and sweats.
import { Wd, chief, idcard, keys, man, mango, move, orchard, palm, show, talk } from './people.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const L = [[0, 'worry hips/side - mango'], [0.63, 'worry chin/side - mango'], [0.98, 'sad tummy/side - mango'], [1.33, 'worry shrug/side - mango']]; return show(stage, dur, { set: s => orchard(s, { store: [0, -3.8] }), items: [{ o: man('boss', 2.6, 'worry hips/side - mango'), at: [-.95, 0, .1], mood: L, sway: [.02, 12] }, { o: man('chief', 2.5, 'stern stop/hips palm keys'), at: [.98, 0, .8], mood: talk(0.18, 1.41, 'stern stop/hips palm keys', 'talk stop/hips palm keys') }, { o: idcard(1.7), at: [.5, 4.95, 1.1], pop: 0.79, sway: [.05, 7] }], f: move(stage, dur, [.15, 2.9, 8.7], [.06, 2.9, 8.3], [.03, 2.9, 0]) });
}
