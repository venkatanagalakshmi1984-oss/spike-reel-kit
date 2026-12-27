// Photo lo plate ekkadundo vetukutundi: a magnifying glass moves over the photo of the car.
import { Wd, flat, lens2, photoC, say, show } from './plate.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#7fb2e6'], cam: [3.0, 9.8, 8.9], items: [{ o: photoC(3.8), at: [0, 3.35, .2] }, { o: lens2(1.7), at: [-1.2, 4.3, 1], mv: [[0.57, 1.17, [1.0, 4.2, 1]], [1.47, 2.07, [-.6, 2.9, 1]]] }, say('WHERE IS IT?', 0, 5.75, 1.17, '#ffd23c')] });
}
