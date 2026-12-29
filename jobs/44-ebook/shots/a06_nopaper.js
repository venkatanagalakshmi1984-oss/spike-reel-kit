// Kaagitam ledu, ink ledu: no paper, no ink.
import { Wd, flat, inkP, paperS, redX, say, show } from './ebook.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: paperS(1.6), at: [-.92, 3.2, .5], pop: 0.09 }, { o: redX(1.2), at: [-.92, 3.2, 1.0], pop: 0.59 }, { o: inkP(1.4), at: [.95, 3.2, .5], pop: 0.93 }, { o: redX(1.2), at: [.95, 3.2, 1.0], pop: 1.28 }, say('NO PAPER!', 0, 5.65, 0.13, '#2f7fd0', { hide: 0.99 }), say('NO INK!', 0, 5.65, 1.03, '#8338ec')], shake: [0.63, 1.33] });
}
