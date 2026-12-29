// Maamoolugaa aa bandiki engine koodaa undadu: usually the car has no engine.
import { Wd, bigCar, engP, parkS, redX, say, show } from './coaster.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => parkS(st, { plain: 1 }), cam: [3.0, 9.6, 8.4], items: [{ o: bigCar(2.5, [['guy', 'w'], ['pinni', 'w']]), at: [0, 2.45, .4] }, { o: engP(1.3), at: [0, 4.25, .8], pop: 1.27 }, { o: redX(1.2), at: [0, 4.25, 1.0], pop: 2.02 }, say('USUALLY...', 0, 5.8, 0.13, '#2f7fd0', { hide: 1.37 }), say('NO ENGINE!', 0, 5.8, 1.41, '#e01b1b', { z: 1.2 })], shake: [2.07] });
}
