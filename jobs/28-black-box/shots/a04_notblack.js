// Endukante adi nallagaa undadu: because it is not black.
import { Wd, bbP, flat, redX, say, show } from './bbox.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.5, 8.5], items: [{ o: bbP(3.2, 'worry', '#23272d', true), at: [0, 2.7, .5] }, { o: redX(1.9), at: [0, 2.7, 1.0], pop: 1.73 }, say('BECAUSE...', 0, 5.6, 0.12, '#2f7fd0', { hide: 1.67 }), say('IT IS NOT BLACK!', 0, 5.6, 1.73, '#e01b1b')], shake: [1.77] });
}
