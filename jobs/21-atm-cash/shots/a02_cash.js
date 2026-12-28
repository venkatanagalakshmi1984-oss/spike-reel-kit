// Dabbulu bayatiki vachaayi: money comes out.
import { HOLD, Wd, atmP, atmS, noteS, say, show } from './cash.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => atmS(st), cam: [2.9, 9.4, 8.5], who: [['amma', -1.0, 3.0, 'shock up open HOLD hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.2 }]], items: [{ o: atmP(2.2, 'CASH', 'happy'), at: [.95, 2.6, .4] }, ...[0, 1, 2].map(i => ({ o: noteS(.95), at: [.9, 1.95, 1.0], pop: 0.42 + i * .1, mv: [[0.42 + i * .1, 0.92 + i * .1, [-.35 + i * .55, 3.9 + (i % 2) * .6, 1.5], 'out']], sway: [.2, 8] })), say('MONEY!', 0, 5.7, 0.42, '#1f9d4d')], shake: [0.47] });
}
