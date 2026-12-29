// PDF aite page alaage untundi: with a PDF the page stays as it is.
import { Wd, filP, flat, pdfPh, say, show } from './ebook.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.5, 8.3], items: [{ o: filP('PDF', 1.5, '#e01b1b', 'smug'), at: [-.95, 3.2, .5], pop: 0.08 }, { o: pdfPh(1.65), at: [.88, 3.15, .5], pop: 0.90 }, say('PDF', 0, 5.7, 0.10, '#e01b1b', { hide: 0.96 }), say('PAGE STAYS THE SAME', 0, 5.7, 1.00, '#2f7fd0')] });
}
