// Dongake thaalaalu isthe: the village boss hands a bunch of keys to a masked thief in front of the mango store.
import { Wd, keys, man, mask, move, orchard, shades, show } from './people.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { store: [0, -3.6] }), items: [{ o: man('boss', 2.6, 'smug hips/out - keys', { shades: true }), at: [-.95, 0, .5], bob: [.03, 7] }, { o: man('raju', 2.35, 'shock shrug/shrug', { mask: true }), at: [1.15, 0, .7], mood: [[1.10, 'happy reach/up']], hop: [.08, 9] }], f: move(stage, dur, [.3, 3.0, 9.6], [.1, 2.9, 8.2], [.1, 2.8, 0], [.1, 2.7, 0]) });
}
