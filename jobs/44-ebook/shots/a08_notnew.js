// Idi kottadi kaadu: this is not new.
import { Wd, homeS, phoneE, say, show } from './ebook.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.3], who: [['babai', -1.0, 2.9, 'shock up open OPEN', { z: 1.0 }]], items: [{ o: phoneE(1.35, { t: 'EBOOK', mood: 'smug' }), at: [.9, 3.1, .8] }, say('IS IT NEW?', 0, 5.65, 0.25, '#2f7fd0', { hide: 0.98 }), say('NO!', 0, 5.65, 1.02, '#e01b1b')], shake: [1.05] });
}
