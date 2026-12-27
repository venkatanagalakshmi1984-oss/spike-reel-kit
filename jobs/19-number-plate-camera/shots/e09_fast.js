// Raadu, second lo veyyo vantulo photo teesestundi: no; one second is cut in a thousand pieces.
import { Wd, blurry, clamp01, counter, cross, flat, plateP, say, show } from './plate.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(3.0, 1.15, '#14181c', '#8dff6a');
  return show(stage, dur, { set: ['flat', '#3a4a8a', '#141a33'], cam: [3.1, 9.8, 8.9], items: [{ o: cross(1.8), at: [0, 3.8, 1.2], pop: 0.03, hide: 0.55 }, { o: blurry(3.0), at: [0, 3.8, .6], hide: 0.55 }, { o: C, at: [0, 4.6, .6], pop: 0.58 }, { o: plateP(3.2, null), at: [0, 2.55, .9], pop: 2.40 }, say('NO BLUR!', 0, 5.85, 2.50, '#1f9d4d')], f: t => C.userData.set(t < 1.10 ? '1 SEC' : '1/' + Math.max(1, Math.round(1000 * clamp01((t - 1.10) / .7))) + ' s'), shake: [0.05, 1.80] });
}
