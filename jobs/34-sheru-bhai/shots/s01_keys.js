// Dongake thaalaalu isthe: the lion boss hands a bunch of keys to a masked monkey in front of the mango store.
import { Wd, jungle, keys, lion, mask, monkey, move, show } from './sheru.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { store: [0, -3.6] }), items: [{ o: lion(2.55, 'smug hips/out - keys', { shades: true }), at: [-.95, 0, .5], bob: [.03, 7] }, { o: monkey(1.95, 'shock shrug/shrug', { mask: true }), at: [1.25, 0, .8], mood: [[0.75, 'laugh reach/up']], hop: [.09, 9] }], f: move(stage, dur, [.3, 3.0, 9.6], [.1, 2.9, 8.3], [.1, 2.75, 0], [.12, 2.65, 0]) });
}
