// Anduke notu meeda raayakandi nalapakandi: so do not write on notes or crush them.
import { T, Wd, crumpP, flat, noSign, penD, redX, say, show } from './note.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.6, 8.4], items: [{ o: noSign(1.8, penD), at: [-.86, 3.4, .6], pop: 1.20 }, { o: crumpP(1.6, 'sad'), at: [.98, 3.2, .5], pop: 2.00 }, { o: redX(1.05), at: [.98, 3.3, 1.0], pop: 2.20 }, say('SO, PLEASE...', 0, 5.75, 0.24, '#1c1612', { hide: 1.30 }), say('DON\'T WRITE ON IT', 0, 5.75, 1.36, '#2f7fd0', { hide: 2.10 }), say('DON\'T CRUSH IT!', 0, 5.75, 2.14, '#e01b1b')], shake: [2.25] });
}
