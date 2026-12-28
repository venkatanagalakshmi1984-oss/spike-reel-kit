// Manamaite chokkaa utukkuntaam: we would just wash the shirt.
import { REACH, Wd, flat, say, shirtP, show, tubW, yard } from './micro.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.8, 9.8, 8.7], who: [['babai', -.7, 3.0, 'dot angry flat REACH +sweat', { z: .8, bob: .12 }]], items: [{ o: tubW(1.9), at: [.6, 1.4, 1.3] }, { o: shirtP(1.4, 1), at: [.6, 2.75, 1.0], bob: [.25, 9] }, say('WE JUST WASH IT', 0, 5.5, 0.13, '#2f7fd0')] });
}
