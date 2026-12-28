// Baadhyatha isthe: in daylight the boss gives the keys; Raju the chief is proud.
import { Wd, chief, heart, keys, man, move, orchard, show } from './people.js';
export async function build({ dur = 1.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s), items: [{ o: man('boss', 2.65, 'happy hips/reach'), at: [-1.05, 0, .2] }, { o: man('chief', 2.4, 'shock down/hips'), at: [1.1, 0, .6], mood: [[0.65, 'happy reach/salute']] }, { o: keys(1.25), at: [.08, 2.05, 1.1], mv: [[0.29, 0.69, [.22, 2.05, 1.1], '']], sway: [.18, 9] }, { o: heart(.75), at: [1.1, 4.45, 1], pop: 0.71, pulse: [.08, 9] }], f: move(stage, dur, [-.3, 2.8, 8.8], [.15, 2.8, 8.3], [0, 2.8, 0], [.05, 2.8, 0]) });
}
