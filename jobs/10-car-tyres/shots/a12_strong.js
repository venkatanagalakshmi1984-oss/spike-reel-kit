// Adi tyre ni balangaa chestundi: the tyre lifts a heavy dumbbell with one breath.
import { Wd, dumbbell, flat, limbsOn, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffd0', '#6cc46a'], cam: [3.2, 9.8, 9.0], items: [{ o: limbsOn(tyreGuy(2.4, 'new', 'worry'), 2.4), at: [0, 2.6, .5], jit: .015, mood: [[1.07, 'happy']] }, { o: dumbbell(3.6), at: [0, 3.9, .8], mv: [[0.37, 1.07, [0, 4.45, .8]]], sway: [.05, 8] }, say('STRONG!', 0, 6.0, 1.12, '#ffd23c')], shake: [1.07] });
}
