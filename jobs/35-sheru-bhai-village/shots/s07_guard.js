// Watchman ni pettaadu: a round watchman marches in with a stick and salutes.
import { Wd, man, move, orchard, say, show, watch } from './people.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { store: [0, -3.8] }), items: [{ o: man('watch', 3.0, 'stern hips/side - stick'), at: [-3.6, 0, .4], mv: [[0.02, 0.52, [0, 0, .4], 'out']], hop: [.07, 11], mood: [[0.63, 'happy salute/side - stick']] }, say('WATCHMAN', 0, 5.25, 0.37, '#2f7fd0', { z: 1.1 })], shake: [[0.12, .03], [0.37, .03]], f: move(stage, dur, [0, 2.7, 9.0], [0, 2.9, 8.4], [0, 3.0, 0]) });
}
