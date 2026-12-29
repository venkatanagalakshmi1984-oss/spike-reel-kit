// Konnadi evaru, baabaaye: who bought it, Baabai himself.
import { REACH, WHO, Wd, cardQ, homeS, phoneE, say, show } from './ebook.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.3, 8.2], who: [['babai', -.7, 3.0, 'happy up grin REACH', { z: 1.0, pop: 0.72 }]], items: [{ o: cardQ('?', 2.4, '#8338ec'), at: [0, 3.2, .6], hide: 0.72, pulse: [.06, 10] }, { o: phoneE(1.35, { t: 'BOUGHT', tc: '#1f9d4d' }), at: [.9, 3.1, 1.0], pop: 0.87 }, say('WHO BOUGHT IT?', 0, 5.6, 0.12, '#2f7fd0', { hide: 0.77 }), say('BABAI!', 0, 5.6, 0.81, '#e01b1b')], shake: [0.87] });
}
