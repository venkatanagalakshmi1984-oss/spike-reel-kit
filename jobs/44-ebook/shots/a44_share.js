// Ammudaite konta bhaagam meeku vastundi: when it sells, a part comes to you.
import { Wd, cakeP, clamp01, flat, say, show } from './ebook.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = cakeP(2.7);
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.3], items: [{ o: K, at: [-.1, 3.2, .5] }, say('WHEN IT SELLS...', 0, 5.7, 0.12, '#2f7fd0', { hide: 0.77 }), say('YOU GET A SHARE', 0, 5.7, 0.81, '#1f9d4d')], f: t => K.userData.set(clamp01((t - 0.87) / .5)) });
}
