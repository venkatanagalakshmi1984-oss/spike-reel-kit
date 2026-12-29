// Dhara meere pedataaru: you set the price.
import { Wd, clamp01, flat, priceT, say, show } from './ebook.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = priceT(3.0);
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.3, 8.1], items: [{ o: T, at: [0, 3.2, .5], pop: 0.13, sway: [.05, 7] }, say('YOU SET THE PRICE', 0, 5.6, 0.48, '#1f9d4d')], f: t => T.userData.set(49 + Math.round(5 * clamp01((t - 0.43) / .8)) * 10) });
}
