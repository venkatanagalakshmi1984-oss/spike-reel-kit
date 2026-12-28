// Peladu tus: it does not burst, just tusss.
import { Wd, flat, puffC, runS, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.4, 8.4], items: [{ o: tyreGuy(2.5, 'new', 'smug'), at: [-.2, 2.9, .5], hide: 0.77 }, { o: tyreGuy(2.5, 'flat', 'calm'), at: [-.2, 2.6, .5], pop: 0.77 }, { o: puffC(1.1), at: [1.3, 2.4, .8], pop: 0.81, mv: [[0.87, 1.27, [1.6, 2.7, .8]]] }, say('NO BURST...', 0, 5.7, 0.11, '#1f9d4d', { hide: 0.77 }), say('TUSSS!', 0, 5.7, 0.81, '#e01b1b')] });
}
