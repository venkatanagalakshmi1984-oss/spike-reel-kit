// Railu chakram koodaa, ante: the train wheel does the same.
import { Wd, flat, glassT, say, show, wheelF } from './trn.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.3, 8.2], items: [{ o: glassT(1.4, 'happy'), at: [-.95, 3.1, .5], sway: [.1, 6] }, { o: wheelF(1.7, 'happy'), at: [.9, 3.1, .5], pop: 0.10, sway: [.1, 6] }, say('TRAIN WHEEL: SAME!', 0, 5.6, 0.40, '#1f9d4d')] });
}
