// Anduke chetulu lopala pettukuni, sibbandi cheppinattu koorchondi: keep your hands inside and sit as the staff tell you.
import { Wd, bigCar, parkS, say, show, tagB } from './coaster.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => parkS(st, { plain: 1 }), cam: [2.9, 9.7, 8.5], who: [['guy', -1.25, 2.9, 'happy up o ONE shirt:#ff7a1a', { z: 1.0 }]], items: [{ o: bigCar(2.3, [['babai', 'h', 0], ['pinni', 'h', 0]]), at: [.65, 2.75, .5] }, { o: tagB('STAFF', 1.3, '#ffd23c'), at: [-.95, 3.95, 1.0], pop: 1.87 }, say('HANDS INSIDE', 0, 5.8, 0.67, '#2f7fd0', { hide: 1.89 }), say('LISTEN TO THE STAFF', 0, 5.8, 1.95, '#1f9d4d')] });
}
