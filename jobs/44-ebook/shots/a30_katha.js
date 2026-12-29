// Katha badulu katti ani raaste: if you write knife instead of story.
import { Wd, arrow2, cardW, flat, say, show } from './ebook.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: cardW('KATHA', 'STORY', 2.2), at: [0, 4.35, .5], pop: 0.10 }, { o: arrow2(.7, '#e01b1b'), at: [0, 3.45, .7], rot: -Math.PI / 2, pop: 0.70 }, { o: cardW('KATTI', 'KNIFE!', 2.2, '#ffe1e1'), at: [0, 2.55, .6], pop: 1.00, jit: .02 }, say('ONE SMALL MISTAKE...', 0, 5.65, 0.25, '#2f7fd0')], shake: [1.05] });
}
