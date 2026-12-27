// Bandi vegangaa veltunte photo masakagaa raavaali kadaa: the fast car gives a blurred photo in our mind.
import { Wd, blurry, carBack, highway, say, show } from './plate.js';
export async function build({ dur = 3.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => highway(st), cam: [2.9, 9.8, 9], items: [{ o: carBack(2.5, '#e63946'), at: [0, 2.7, .6], jit: .03, mv: [[1.63, 1.83, [0, -3, .6], 'in']] }, { o: blurry(3.2), at: [0, 3.2, 1], pop: 1.88, jit: .03 }, say('BLURRY PHOTO?', 0, 5.7, 2.33, '#ffd23c')] });
}
