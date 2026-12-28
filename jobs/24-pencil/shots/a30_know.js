// Endukante manam tappulu chestaamani vaallaki telusu: because they know we make mistakes.
import { Wd, flat, mist, pencil, say, show } from './pencil.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.8, 8.6], items: [{ o: mist(2.5), at: [-.45, 3.1, .4], rot: .06 }, { o: pencil(.75, 2.8, '#e63946', 'smug'), at: [1.3, 3.6, .8], sway: [.08, 6] }, say('WE MAKE MISTAKES', 0, 5.75, 0.27, '#1c1612', { hide: 2.02 }), say('THEY KNOW US!', 0, 5.75, 2.08, '#e01b1b')] });
}
