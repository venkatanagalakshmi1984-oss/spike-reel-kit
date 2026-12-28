// Mundu card petti pin kodataam: card first, then the PIN.
import { Wd, atmP, cardA, flat, pinB, say, show } from './cash.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.6, 8.7], items: [{ o: atmP(2.4, 'CARD?', 'happy'), at: [0, 2.9, .3] }, { o: cardA(1.3), at: [1.9, 2.4, .9], mv: [[0.42, 0.92, [.55, 2.85, .9], 'in']], hide: 0.97 }, { o: pinB(4, 2.4), at: [0, 2.3, 1.0], pop: 1.07 }, say('CARD IN', 0, 5.75, 0.45, '#ffd23c', { hide: 0.97 }), say('SECRET PIN', 0, 5.75, 1.02, '#e01b1b')] });
}
