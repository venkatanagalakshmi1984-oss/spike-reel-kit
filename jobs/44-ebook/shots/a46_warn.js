// Okka hechcharika: one warning.
import { Wd, flat, say, show, warnT } from './ebook.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.2, 8.1], items: [{ o: warnT(2.6), at: [0, 3.2, .5], pop: 0.07, pulse: [.04, 12] }, say('ONE WARNING!', 0, 5.55, 0.73, '#e01b1b')], shake: [0.78] });
}
