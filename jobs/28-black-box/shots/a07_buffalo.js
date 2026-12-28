// Maa oollo nalla gede peru tellamma annattu: like a black buffalo named White-amma in our village.
import { Wd, buffP, meadowS, say, show, tagP } from './bbox.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => meadowS(st), cam: [3.0, 9.7, 8.6], items: [{ o: buffP(3.4, 'happy'), at: [0, 2.7, .5], hop: [.05, 8] }, { o: tagP('TELLAMMA', 2.4), at: [0, 4.6, .9], pop: 1.51, sway: [.05, 6] }, say('OUR BLACK BUFFALO', 0, 5.75, 0.43, '#1c1612', { hide: 1.68 }), say('NAMED "WHITE"!', 0, 5.75, 1.73, '#e01b1b')] });
}
