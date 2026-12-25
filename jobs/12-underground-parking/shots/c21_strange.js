// Konni chotla inkaa vichitram: Baabai's eyes go wide.
import { HOLD, Wd, flat, say, show } from './park.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e3d5ff', '#a184e8'], cam: [2.9, 9.4, 8.6], who: [['babai', 0, 3.2, [[0, 'dot up tache THINK'], [0.69, 'shock up open HOLD']]]], items: [say('STRANGE!', 0, 5.5, 0.78, '#ffd23c')] });
}
