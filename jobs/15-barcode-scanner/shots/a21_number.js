// Undedi oka number maatrame: only a number is inside.
import { Wd, bigCode, flat, pic, rr, say, show } from './barcode.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.4, 8.6], items: [{ o: bigCode(3.1), at: [0, 3.3, .3] }, { o: pic(1000, 260, 3.2, g => { rr(g, 20, 20, 960, 220, 60, 'rgba(255,210,60,.12)', '#e01b1b', 26); }), at: [0, 2.43, .6], pop: 0.47, pulse: [.03, 12] }, say('ONLY A NUMBER', 0, 5.6, 0.57, '#1f9d4d')], shake: [0.52] });
}
