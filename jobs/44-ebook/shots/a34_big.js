// Peru peddagaa, bomma okkate: big title, only one picture.
import { Wd, canvP, flat, say, show } from './ebook.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const V = canvP(2.5);
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.4], items: [{ o: V, at: [0, 3.15, .5] }, say('BIG TITLE', 0, 5.75, 0.10, '#e01b1b', { hide: 1.05 }), say('ONLY ONE PICTURE', 0, 5.75, 1.10, '#1f9d4d')], shake: [0.45, 1.50], f: t => V.userData.set(t > 1.30 ? 2 : t > 0.40 ? 1 : 0) });
}
