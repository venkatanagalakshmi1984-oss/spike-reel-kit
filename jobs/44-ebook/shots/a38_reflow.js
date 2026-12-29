// Aksharaalu phone size ki taggattu sardukuntaayi: the letters arrange themselves to fit the phone size.
import { Wd, clamp01, flat, flowP, say, show } from './ebook.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = flowP(3.4);
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.4], items: [{ o: F, at: [0, 3.2, .5] }, say('EPUB', 0, 5.75, 0.09, '#1f9d4d', { hide: 0.73 }), say('TEXT FITS THE PHONE!', 0, 5.75, 0.77, '#2f7fd0')], f: t => F.userData.set(.5 - .5 * Math.cos(clamp01((t - 0.43) / 1.6) * Math.PI * 2)) });
}
