// Lopali kovvu karigi chikkati paste: the fat melts and the bean turns to thick paste.
import { CHOC, Wd, bean, bowlB, dropC, flat, say, show } from './choco.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe3a8', '#e08a4a'], cam: [3.0, 9.6, 8.7], items: [{ o: bean(1.7, 'sleepy', '#5a2f18'), at: [0, 3.9, .3], mv: [[0.45, 1.25, [0, 2.6, .3], '']], hide: 1.30 }, { o: bowlB(3.1, CHOC, 'happy'), at: [0, 2.75, .8], pulse: [.02, 8] }, ...[-.7, .1, .8].map((x, i) => ({ o: dropC(.34, '#ffd86b'), at: [x, 4.2, .9], mv: [[0.50 + i * .2, 0.95 + i * .2, [x, 3.3, .9], 'in']], pop: 0.45 + i * .2, hide: 0.97 + i * .2 })), say('COCOA PASTE', 0, 5.6, 1.95, '#8a6a44')] });
}
