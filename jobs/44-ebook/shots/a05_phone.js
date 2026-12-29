// Ante, phone lo chadive pustakam: a book you read on a phone.
import { REACH, Wd, bookC, homeS, phoneE, say, show } from './ebook.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = phoneE(1.5, { t: 'STORY' });
  return show(stage, dur, { set: st => homeS(st, '#d9f0e2'), cam: [2.9, 9.5, 8.4], who: [['pinni', -1.0, 2.8, 'happy up smile REACH', { z: 1.0 }]], items: [{ o: bookC(1.9, 'happy', '#2f7fd0'), at: [.8, 3.2, .7], hide: 0.65 }, { o: P, at: [.8, 3.2, .8], pop: 0.65 }, say('A BOOK YOU READ', 0, 5.7, 0.08, '#2f7fd0', { hide: 0.60 }), say('ON YOUR PHONE!', 0, 5.7, 0.65, '#1f9d4d')] });
}
