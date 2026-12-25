// Nuvvu otti rubber mukkavi, annaadu: he points and shouts; the tyre is in tears.
import { Wd, flat, road, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 9], who: [['mama', -1.25, 2.9, 'wide angry shout PUSH', { bob: .1, f: 11 }]], items: [{ o: tyreGuy(2.4, 'flat', 'sad'), at: [.85, 2.0, 1], sway: [.04, 9] }, say('ONLY RUBBER!', .1, 5.3, 0.87, '#ffd23c')] });
}
