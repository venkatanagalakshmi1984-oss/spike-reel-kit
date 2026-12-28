// Enuguni security pettaadu: an elephant in a guard cap marches in with a stick.
import { Wd, elephant, jungle, move, say, show } from './sheru.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { store: [0, -3.8] }), items: [{ o: elephant(3.0, 'stern hips/side - stick'), at: [-3.6, 0, .4], mv: [[0.02, 0.67, [0, 0, .4], 'out']], hop: [.07, 10], mood: [[0.72, 'happy salute/side - stick']] }, say('SECURITY', 0, 5.15, 0.62, '#2f7fd0', { z: 1.1 })], shake: [[0.17, .04], [0.47, .04]], f: move(stage, dur, [0, 2.6, 9.0], [0, 2.8, 8.2], [0, 2.9, 0]) });
}
