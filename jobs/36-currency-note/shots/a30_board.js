// Vaatito chekka boardulu koodaa cheyochu: boards can also be made from them.
import { Wd, boardP, flat, say, show } from './note.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.3], items: [{ o: boardP(3.4, 'happy'), at: [0, 3.0, .5], pop: 0.50 }, say('BECOMES BOARDS!', 0, 5.7, 0.82, '#1f9d4d')] });
}
