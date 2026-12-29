// Google Docs uchitam: Google Docs is free.
import { Wd, deskS, docW, say, show } from './ebook.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = docW(3.0, { t: 'GOOGLE DOCS', big: 'FREE!' });
  return show(stage, dur, { set: st => deskS(st), cam: [2.9, 9.2, 8.2], items: [{ o: D, at: [0, 3.3, .5], pop: 0.07 }, say('IT IS FREE!', 0, 5.55, 0.71, '#1f9d4d')], shake: [0.77] });
}
