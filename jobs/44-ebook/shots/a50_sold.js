// Modati roje oka copy ammudaindi: one copy sold on the very first day.
import { Wd, curP, say, shopScr, show, skyS } from './ebook.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = shopScr(1.75);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: S, at: [0, 3.5, .5] }, { o: curP(.6), at: [1.6, 1.6, 1.1], mv: [[1.00, 1.60, [.72, 2.82, 1.1]]] }, say('ON THE FIRST DAY', 0, 5.75, 0.12, '#2f7fd0', { hide: 1.06 }), say('1 COPY SOLD!', 0, 5.75, 1.10, '#1f9d4d')], shake: [1.85], f: t => S.userData.set(t > 1.80 ? 1 : 0) });
}
