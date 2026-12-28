// Baadhyatha isthe: in daylight the boss gives the keys; the monkey is proud.
import { Wd, chief, heart, jungle, keys, lion, move, show } from './sheru.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s), items: [{ o: lion(2.6, 'happy hips/reach'), at: [-1.05, 0, .2] }, { o: chief(2.2, 'shock down/hips'), at: [1.15, 0, .6], mood: [[0.72, 'happy reach/salute']] }, { o: keys(1.25), at: [.1, 1.95, 1.1], mv: [[0.32, 0.77, [.28, 1.95, 1.1], '']], sway: [.18, 9] }, { o: heart(.75), at: [1.1, 4.0, 1], pop: 0.79, pulse: [.08, 9] }], f: move(stage, dur, [-.3, 2.8, 8.4], [.2, 2.7, 8.0], [0, 2.7, 0], [.08, 2.7, 0]) });
}
