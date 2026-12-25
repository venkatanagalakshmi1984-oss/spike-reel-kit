// Kaani elaa: Baabai scratches his head.
import { Wd, flat, say, show } from './park.js';
export async function build({ dur = 0.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [2.9, 9.4, 8.6], who: [['babai', 0, 3.2, 'dot up tache THINK']], items: [say('BUT HOW?', 0, 5.5, 0.07)] });
}
