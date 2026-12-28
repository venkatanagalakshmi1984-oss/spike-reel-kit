// Peru black box: but the name is black box.
import { Wd, bbP, flat, say, show, tagP } from './bbox.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.4], items: [{ o: bbP(3.1, 'smug'), at: [0, 3.3, .5] }, { o: tagP('BLACK BOX', 2.6), at: [0, 1.75, .9], pop: 0.40, sway: [.06, 6] }, say('BUT THE NAME...', 0, 5.65, 0.10, '#e01b1b')] });
}
