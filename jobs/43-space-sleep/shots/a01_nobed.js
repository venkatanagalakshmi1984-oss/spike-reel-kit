// Antarikshamlo mancham undadu: there is no bed in space.
import { Wd, bedX, redX, say, show, spaceS } from './spc.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => spaceS(st), cam: [3.0, 9.5, 8.3], items: [{ o: bedX(3.0), at: [0, 3.5, .5], rot: .15, bob: [.1, 3] }, { o: redX(2.1), at: [0, 3.5, 1.0], pop: 1.34 }, say('IN SPACE...', 0, 5.7, 0.10, '#2f7fd0', { hide: 0.96 }), say('NO BED!', 0, 5.7, 1.00, '#e01b1b')], shake: [1.40] });
}
