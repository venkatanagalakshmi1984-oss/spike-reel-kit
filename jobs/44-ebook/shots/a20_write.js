// Moodo adugu, raayadam: step three, writing.
import { Wd, flat, pen, say, show, stepP } from './ebook.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e6d9ff', '#8f6fe0'], cam: [3.0, 9.3, 8.1], items: [{ o: stepP(3, 2.3, '#8338ec'), at: [-.45, 3.2, .5], pop: 0.21 }, { o: pen(1.7), at: [1.15, 3.9, .9], rot: .9, pop: 0.93, sway: [.14, 12] }, say('WRITING!', 0, 5.6, 1.03, '#e01b1b')], shake: [1.08] });
}
