// Verevaalla raatalu, bommalu copy kottakandi: do not copy other people's writing or pictures.
import { T, Wd, canvPic, copyB, flat, redX, say, show } from './ebook.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.4], items: [{ o: copyB(1.8), at: [-.92, 3.3, .5], pop: 0.09 }, { o: canvPic(1.7), at: [.95, 3.3, .5], pop: 1.27 }, { o: redX(1.4), at: [-.92, 3.3, 1.0], pop: 1.89 }, { o: redX(1.4), at: [.95, 3.3, 1.0], pop: 2.02 }, say('OTHERS\' WORDS', 0, 5.75, 0.22, '#2f7fd0', { hide: 1.29 }), say('OTHERS\' PICTURES', 0, 5.75, 1.33, '#8338ec', { hide: 1.85 }), say('DON\'T COPY!', 0, 5.75, 1.89, '#e01b1b')], shake: [1.92] });
}
