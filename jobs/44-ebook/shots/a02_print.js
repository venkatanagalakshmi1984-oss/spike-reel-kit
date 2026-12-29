// Kaani pustakam achchu veyinchaalante dabbu kaavaali: printing a book needs money.
import { Wd, flat, moneyB, pressB, say, show } from './ebook.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.7, 8.5], items: [{ o: pressB(3.2, 'smug'), at: [0, 3.9, .4], jit: .02 }, { o: moneyB('Rs', 1.35), at: [-1.1, 2.6, .9], pop: 2.03 }, { o: moneyB('Rs', 1.35), at: [.05, 2.5, 1.0], pop: 2.18 }, { o: moneyB('Rs', 1.35), at: [1.12, 2.65, .95], pop: 2.33 }, say('TO PRINT A BOOK...', 0, 5.8, 0.43, '#2f7fd0', { hide: 1.98 }), say('YOU NEED MONEY!', 0, 5.8, 2.03, '#e01b1b')], shake: [2.08] });
}
