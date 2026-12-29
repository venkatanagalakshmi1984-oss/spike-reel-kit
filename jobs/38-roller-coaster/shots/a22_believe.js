// Nammakam ledaa: don't you believe it.
import { T, Wd, flat, say, show } from './coaster.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [2.9, 9.0, 8.2], who: [['pinni', 0, 3.4, 'dot worried smug THINK', { z: .8 }]], items: [say('DON\'T BELIEVE IT?', 0, 5.6, 0.20, '#8338ec')] });
}
