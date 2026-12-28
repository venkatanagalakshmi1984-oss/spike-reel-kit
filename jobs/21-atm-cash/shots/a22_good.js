// Manchi notle mana chetiki vastaayi: only good notes reach our hand.
import { REACH, Wd, atmP, flat, noteP, say, show } from './cash.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [2.9, 9.6, 8.7], who: [['amma', -.95, 3.0, 'happy up grin REACH hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.1 }]], items: [{ o: atmP(1.9, 'ENJOY', 'happy'), at: [1.1, 2.55, .4] }, { o: noteP(1.4, '500', 'happy'), at: [.9, 2.6, 1.4], mv: [[0.37, 0.97, [-.35, 4.2, 1.4], 'out']], sway: [.08, 8] }, say('ONLY GOOD NOTES', 0, 5.7, 0.12, '#1f9d4d')] });
}
