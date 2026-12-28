// Andaroo Holmes techchina junior artistle: all of them are actors hired by Holmes.
import { HOLD, Wd, london, say, show } from './holmes.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'villa'), cam: [2.9, 9.8, 8.8], who: [['thief', -1.2, 2.7, [[0, 'wide angry shout HOLD'], [1.63, 'happy up grin wave']], { z: 1.3 }], ['guy', -.4, 2.95, [[0, 'wide angry shout PUSH'], [1.63, 'happy up grin']], { z: .6 }], ['babai', .45, 2.95, [[0, 'wide angry shout HOLD'], [1.63, 'happy up grin wave']], { z: .7 }], ['groom', 1.2, 2.7, [[0, 'wide angry shout PUSH'], [1.63, 'happy up grin']], { z: 1.35 }]], items: [say('ALL ACTING!', 0, 5.6, 0.23, '#ffd23c', { hide: 1.63 }), say('JUNIOR ARTISTS!', 0, 5.6, 1.69, '#e01b1b')] });
}
