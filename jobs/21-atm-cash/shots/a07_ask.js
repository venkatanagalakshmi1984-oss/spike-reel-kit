// Machine ventane bank ni adugutundi veella khaataalo dabbulu unnaayaa: it asks the bank, do they have money.
import { Wd, arrow2, atmP, bankP, flat, say, show } from './cash.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#f0a04a'], cam: [3.1, 9.8, 8.8], items: [{ o: atmP(1.7, 'HELLO?', 'happy'), at: [-1.05, 2.95, .5], jit: .008 }, { o: bankP(1.9), at: [1.0, 3.1, .4] }, ...[0, 1, 2, 3].map(i => ({ o: arrow2(.45, '#e01b1b'), at: [-.5, 4.35, .9], pop: 0.73 + i * .25, mv: [[0.73 + i * .25, 1.73 + i * .25, [1.0, 4.35, .9]]], hide: 1.78 + i * .25 })), say('CALLING BANK', 0, 5.8, 0.85, '#2f7fd0', { hide: 1.88 }), say('ANY MONEY THERE?', 0, 5.8, 1.93, '#e01b1b')] });
}
