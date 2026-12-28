// Paigaa okka tyre kaadu: and it is not just one tyre.
import { Wd, flat, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.4, 8.5], items: [{ o: tyreGuy(1.5, 'new', 'happy'), at: [0, 3.2, .7] }, { o: tyreGuy(1.3, 'new', 'happy'), at: [-1.2, 2.6, .5], pop: 1.07 }, { o: tyreGuy(1.3, 'new', 'happy'), at: [1.2, 2.6, .5], pop: 1.22 }, { o: tyreGuy(1.1, 'new', 'happy'), at: [-.7, 4.4, .4], pop: 1.37 }, { o: tyreGuy(1.1, 'new', 'happy'), at: [.75, 4.4, .4], pop: 1.47 }, say('NOT JUST ONE!', 0, 5.7, 0.87, '#ffd23c')] });
}
