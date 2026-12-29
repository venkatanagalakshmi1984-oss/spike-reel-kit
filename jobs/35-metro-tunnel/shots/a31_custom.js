// Adi paata aanavaayitee: that is an old custom.
import { Wd, flat, flowerG, say, show, tbmF } from './metro.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.4], items: [{ o: tbmF(2.5, 'happy'), at: [0, 3.35, .5] }, { o: flowerG(2.9), at: [0, 2.75, .9], pop: 0.23 }, say('AN OLD CUSTOM', 0, 5.7, 0.33, '#8338ec')] });
}
