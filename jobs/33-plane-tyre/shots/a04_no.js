// Maamoolugaa peladu: normally it does not burst.
import { Wd, flat, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.4, 8.5], items: [{ o: tyreGuy(2.7, 'new', 'smug'), at: [0, 2.8, .5], hop: [.07, 9] }, say('NORMALLY, NO!', 0, 5.6, 0.43, '#1f9d4d')] });
}
