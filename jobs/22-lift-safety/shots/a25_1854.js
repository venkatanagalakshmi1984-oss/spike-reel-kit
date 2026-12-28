// Paddenimidi vandala yaabhai naalugulo New York lo: New York, 1854.
import { Wd, clamp01, counter, hallS, heads, say, show } from './lift.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.9, 1.35, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => hallS(st), cam: [3.0, 9.8, 8.8], items: [{ o: C, at: [0, 3.9, .8] }, { o: heads(3.9), at: [0, 1.6, 1.0], hop: [.05, 8] }, say('THE YEAR...', 0, 5.6, 0.23, '#2f7fd0', { hide: 1.93 }), say('NEW YORK', 0, 5.6, 1.99, '#e01b1b')], f: t => C.userData.set(String(1804 + Math.round(50 * clamp01((t - 0.33) / 1.4)))) });
}
