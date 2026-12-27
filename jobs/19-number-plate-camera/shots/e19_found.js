// Bumper kaadu, sticker kaadu, dorikindi: a red box says no twice, then green finds the plate.
import { Wd, flat, frameB, photoC, say, show } from './plate.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#7fb2e6'], cam: [3.05, 9.4, 8.5], items: [{ o: photoC(3.8), at: [0, 3.35, .2] }, { o: frameB(2.7, .42, '#e01b1b'), at: [0, 2.63, .5], pop: 0.02, hide: 0.88 }, { o: frameB(.55, .55, '#e01b1b'), at: [-.86, 2.99, .5], pop: 0.90, hide: 1.70 }, { o: frameB(1.4, .55, '#3ddc84'), at: [0, 2.98, .5], pop: 1.76, pulse: [.05, 10] }, say('NOT BUMPER', 0, 5.7, 0.05, '#4a4f57', { hide: 0.88 }), say('NOT STICKER', 0, 5.7, 0.92, '#4a4f57', { hide: 1.72 }), say('FOUND IT!', 0, 5.7, 1.78, '#1f9d4d')], shake: [1.78] });
}
