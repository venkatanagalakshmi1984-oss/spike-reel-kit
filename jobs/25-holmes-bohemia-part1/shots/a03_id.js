// Aadhaar photo kaadu lendi: no, not his ID card photo.
import { Wd, X, flat, idCard, say, show } from './holmes.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [2.9, 9.4, 8.6], items: [{ o: idCard(3.5), at: [0, 3.4, .5], rot: -.06, sway: [.04, 6] }, { o: X(1.7), at: [.2, 3.3, 1.0], pop: 0.74 }, say('NOT THIS PHOTO!', 0, 5.55, 0.74, '#e01b1b')], shake: [0.78] });
}
