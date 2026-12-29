// Snehitudiki choopinchandi: show it to a friend.
import { REACH, Wd, homeS, pageP, say, show } from './ebook.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.3], who: [['pinni', -1.15, 2.75, 'happy up smile REACH', { z: 1.0 }], ['guy', 1.15, 2.85, 'dot worried open THINK', { z: 1.0 }]], items: [{ o: pageP(1.1, 'worry'), at: [0, 3.3, .9], sway: [.06, 6] }, say('SHOW A FRIEND', 0, 5.65, 0.09, '#1f9d4d')] });
}
