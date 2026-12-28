// Raatriki musugulo vastaa donga anukokandi: I will come tonight in a mask, do not take me for a thief.
import { Wd, flat, noteP, say, show } from './holmes.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#3b4a86', '#141a3c'], cam: [2.9, 9.4, 8.4], items: [{ o: noteP(3.0), at: [0, 3.15, .4], sway: [.025, 5] }, say('NOT A THIEF!', 0, 5.55, 1.93, '#e01b1b', { z: 1.2 })], shake: [1.98] });
}
