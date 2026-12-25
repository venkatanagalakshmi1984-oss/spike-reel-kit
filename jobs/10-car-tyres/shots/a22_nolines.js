// Daani meeda geetalu levu: a magnifying glass finds no lines at all.
import { Wd, factory, lens, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [3.1, 9.6, 8.6], items: [{ o: tyreGuy(3.3, 'smooth', 'calm'), at: [0, 3.1, .2] }, { o: lens(1.9), at: [-1.0, 3.3, 1.2], mv: [[0, dur, [1.0, 3.9, 1.2]]], bob: [.15, 5] }, say('NO LINES', 0, 5.7, 0.57)] });
}
