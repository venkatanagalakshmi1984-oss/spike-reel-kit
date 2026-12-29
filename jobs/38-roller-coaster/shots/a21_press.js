// Manam seetuke nokkukuntaam: we are pressed into the seat.
import { Wd, arrow2, bigCar, flat, say, show } from './coaster.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.4, 8.2], items: [{ o: bigCar(2.8, [['guy', 'h', 0], ['pinni', 'h', 0]]), at: [0, 3.9, .5], rot: Math.PI }, { o: arrow2(1.0, '#1f9d4d'), at: [-.5, 2.5, .9], rot: Math.PI / 2, pop: 1.17, bob: [.12, 9] }, { o: arrow2(1.0, '#1f9d4d'), at: [.5, 2.5, .9], rot: Math.PI / 2, pop: 1.32, bob: [.12, 9] }, say('PRESSED INTO THE SEAT', 0, 5.7, 1.19, '#1f9d4d')], shake: [1.72] });
}
