// Kaani raatriki raatre koteeswarulu aiporu: but you will not become a millionaire overnight.
import { Wd, crownB, moneyB, nightS, say, show } from './ebook.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => nightS(st), cam: [2.9, 9.7, 8.5], who: [['babai', 0, 3.0, [[0, 'happy smug grin OPEN'], [2.17, 'shock worried sad hips']], { z: 1.0 }]], items: [{ o: crownB(1.0), at: [0, 3.22, 1.2], pop: 0.87, hide: 2.17, bob: [.03, 9] }, { o: moneyB('Rs', 1.2), at: [-1.2, 2.75, 1.3], pop: 0.77, hide: 2.17 }, { o: moneyB('Rs', 1.2), at: [1.2, 2.75, 1.3], pop: 0.97, hide: 2.17 }, say('RICH OVERNIGHT?', 0, 5.75, 0.77, '#8338ec', { hide: 2.15 }), say('NO!', 0, 5.75, 2.19, '#e01b1b')], shake: [2.22] });
}
