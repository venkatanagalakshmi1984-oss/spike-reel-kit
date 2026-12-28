// Idi vini maa taatayya donga meesamto vachchaadu: hearing this my grandfather comes in a fake moustache.
import { Wd, say, show, yard } from './holmes.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 8.6], who: [['tatam', -2.8, 3.3, [[0, 'dot smug - hips'], [1.51, 'dot smug - wave']], { z: 1.2, mv: [[0.07, 0.97, 0]], bob: .12, f: 11 }]], items: [say('MY TATAYYA...', 0, 5.6, 0.63, '#2f7fd0', { hide: 1.47 }), say('FAKE MOUSTACHE!', 0, 5.6, 1.51, '#e01b1b')] });
}
