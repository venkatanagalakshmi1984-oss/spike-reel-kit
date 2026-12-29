// Download lo EPUB nokkandi: under download, press EPUB.
import { Wd, curP, deskS, menuP, say, show } from './ebook.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const U = menuP(3.2);
  return show(stage, dur, { set: st => deskS(st), cam: [3.0, 9.4, 8.2], items: [{ o: U, at: [0, 3.3, .5] }, { o: curP(.8), at: [1.6, 1.4, 1.1], mv: [[0.47, 1.02, [.8, 2.3, 1.1]]] }, say('PRESS "EPUB"', 0, 5.65, 0.97, '#1f9d4d')], shake: [1.12], f: t => U.userData.set(t > 1.07 ? 1 : 0) });
}
