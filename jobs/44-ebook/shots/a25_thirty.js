// Nelaki muppai pagelu: thirty pages a month.
import { Wd, clamp01, counter, flat, pageP, say, show } from './ebook.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.9, .95, '#14181c', '#8dff6a');
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.3, 8.2], items: [...Array.from({ length: 10 }, (_, i) => ({ o: pageP(1.35, i === 9 ? 'happy' : 'none'), at: [-.35 + i * .075, 2.4 + i * .06, .3 + i * .03], pop: 0.03 + i * .07 })), { o: C, at: [0, 4.55, .9], pop: 0.13 }, say('IN A MONTH: 30 PAGES', 0, 5.6, 0.53, '#e01b1b')], f: t => C.userData.set(Math.round(30 * clamp01((t - 0.13) / .9))) });
}
