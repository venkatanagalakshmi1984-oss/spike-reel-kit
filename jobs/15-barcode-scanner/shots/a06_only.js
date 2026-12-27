// Machine maatrame chadavagalige: Baabai cannot read it with a lens; the machine laughs.
import { Wd, bigCode, flat, lens2, mark, say, show } from './barcode.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#7fb2e6'], cam: [2.9, 9.8, 8.9], who: [['babai', -1.0, 3.0, 'wide worried wavy THINK', { z: 1.2 }]], items: [{ o: bigCode(1.9), at: [.85, 3.6, .4] }, { o: lens2(1.15), at: [.7, 3.4, 1.3], sway: [.12, 6], bob: [.1, 5] }, ...[0, 1, 2].map(i => ({ o: mark('?', .55), at: [-1.45 + i * .45, 3.75 + (i % 2) * .25, 1.2], pop: 0.13 + i * .15 })), say('HUMANS: NO', 0, 5.85, 0.43, '#4a4f57')] });
}
