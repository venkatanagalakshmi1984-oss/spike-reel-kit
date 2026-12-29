// Deeni taata evaro telusaa: do you know who its grandfather is.
import { WHO, Wd, flat, oldCar, say, show } from './coaster.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#d9a55c'], cam: [3.0, 9.3, 8.2], items: [{ o: oldCar(3.0), at: [0, 3.0, .5], hop: [.06, 7] }, say('WHO IS ITS GRANDPA?', 0, 5.65, 0.50, '#8338ec')] });
}
