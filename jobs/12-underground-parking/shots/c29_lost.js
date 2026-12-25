// Neellu odipoyaayi: the water villain is squashed under the slab with a white flag.
import { Wd, ground, pit, say, show, slab, slot, tick, villain } from './park.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const p = pit(3.3, '#c9b190'); scene.add(p); p.userData.set(2.6); const W = slot(6, '#2f7fd0', -1.05); scene.add(W); W.userData.fill(0, -1, .9);
  return show(stage, dur, { set: 'none', cam: [2.9, 9.4, 8.6], items: [{ o: slab(3.2, 'happy'), at: [0, 2.6, -.5], hop: [.06, 12] }, { o: villain(1.5, 'sad'), at: [0, .75, -.2] }, { o: tick(1.2), at: [1.2, 3.6, .4], pop: 0.10 }, say('WATER LOST!', 0, 5.4, 0.39, '#1f9d4d')] });
}
