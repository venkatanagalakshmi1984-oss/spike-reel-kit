// Maa maavayya electric car konnaadu: Maavayya proudly drives in with a green electric car.
import { Wd, carPic, plugCable, road, say, show } from './ev.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const c = carPic(3.5, '#33b887', 'happy');
  return show(stage, dur, { set: 'road', cam: [2.9, 10, 9.2], who: [['mama', -1.25, 2.95, [[0, 'happy up grin wave'], [1.00, 'happy smug tache hips']], { z: 1.9 }]], items: [{ o: c, at: [-3.8, 1.95, .8], mv: [[0, 1.10, [.35, 1.95, .8], 'out']], hop: [.03, 14] }, { o: plugCable(1.0), at: [-3.8, 1.5, .9], mv: [[0, 1.10, [2.25, 1.5, .9], 'out']], hide: 0.02 }, say('ELECTRIC CAR', 0, 5.4, 1.00, '#1f9d4d')] });
}
