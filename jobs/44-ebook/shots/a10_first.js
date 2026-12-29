// Modati ebook type chesaadu: typed the first ebook.
import { Wd, clamp01, deskS, docW, say, show } from './ebook.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = docW(3.0, { t: 'FIRST EBOOK', h: 'JULY 4, 1971' });
  return show(stage, dur, { set: st => deskS(st), cam: [2.9, 9.4, 8.3], items: [{ o: D, at: [0, 3.35, .5] }, say('TYPED THE FIRST EBOOK', 0, 5.65, 0.13, '#1f9d4d')], f: t => D.userData.set(clamp01((t - 0.13) / 1.5)) });
}
