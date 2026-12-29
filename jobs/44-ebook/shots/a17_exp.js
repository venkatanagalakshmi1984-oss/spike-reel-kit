// Anubhavam muppai ellu: experience, thirty years.
import { Wd, clamp01, counter, homeS, say, show } from './ebook.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.4, 1.1, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.3, 8.2], who: [['babai', -1.0, 2.9, 'happy smug smile hips', { z: 1.0 }]], items: [{ o: C, at: [.68, 3.4, .8], pop: 0.33, s: .75 }, say('EXPERIENCE:', 0, 5.6, 0.09, '#2f7fd0', { hide: 0.71 }), say('30 YEARS!', 0, 5.6, 0.75, '#e01b1b')], f: t => C.userData.set(Math.round(30 * clamp01((t - 0.33) / .5))), shake: [0.83] });
}
