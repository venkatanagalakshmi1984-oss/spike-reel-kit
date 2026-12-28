// Maa taatayya pin marchipokundaa godugu meeda raasaadu: Taatayya writes his PIN on an umbrella.
import { REACH, Wd, penP, pinB, say, show, umb, yard } from './cash.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 8.8], who: [['tata', -.95, 3.0, 'happy smug - REACH', { z: 1.2 }]], items: [{ o: umb(2.3), at: [.8, 3.2, .8] }, { o: pinB(4, 1.4), at: [.8, 3.72, 1.2], pop: 2.57 }, { o: penP(.8), at: [.2, 3.3, 1.5], pop: 1.77, mv: [[2.07, 3.27, [1.2, 3.35, 1.5]]], bob: [.06, 20] }, say('PIN ON UMBRELLA', 0, 5.75, 2.23, '#8338ec')] });
}
