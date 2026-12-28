// Tarvaata paareyaru: after that they don't throw it away.
import { Wd, flat, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.4, 8.4], items: [{ o: tyreGuy(2.3, 'smooth', 'sad'), at: [0, 2.8, .5], mood: [[0, 'sad'], [0.53, 'happy']] }, say('THROW IT AWAY? NO!', 0, 5.6, 0.23, '#e01b1b')] });
}
