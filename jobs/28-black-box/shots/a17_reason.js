// Edainaa tappu jarigite kaaranam telusukuni: if something goes wrong, to learn the reason.
import { Wd, docP, flat, lens2, say, show } from './bbox.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.6, 8.5], items: [{ o: docP(2.0), at: [-.2, 2.8, .4] }, { o: lens2(1.7), at: [1.6, 4.4, .9], mv: [[0.83, 1.63, [-.4, 3.4, .9]], [1.63, 2.43, [.4, 2.3, .9]]] }, say('SOMETHING WENT WRONG?', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.35 }), say('FIND THE REASON', 0, 5.7, 1.41, '#e01b1b')] });
}
