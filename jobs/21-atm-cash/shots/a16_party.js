// Manaki pandaga: a party for us.
import { Wd, flat, noteS, say, show } from './cash.js';
export async function build({ dur = 1.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [2.9, 9.6, 8.7], who: [['babai', -.75, 3.0, 'happy up grin UP', { z: 1.2, bob: .3, f: 11 }], ['pinni', .85, 2.7, 'happy up open UP', { z: 1.2, bob: .3, f: 12 }]], items: [say('PARTY!', 0, 5.7, 0.10, '#ffd23c'), ...[0, 1, 2, 3, 4, 5].map(i => ({ o: noteS(.6), at: [-1.6 + i * .64, 6.8 + (i % 3) * .5, .6], mv: [[0.00 + i * .05, 1.70, [-1.6 + i * .64, 1.6, .6], 'lin']], sway: [.4, 7] }))] });
}
