// Oka vaipu laavu, inko vaipu sannam: one side fat, the other side thin.
import { Wd, arrow2, flat, say, show, wheelF } from './trn.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.4, 8.2], items: [{ o: wheelF(2.7, 'none', 1), at: [0, 3.0, .5] }, { o: arrow2(.8, '#e01b1b'), at: [-1.35, 3.1, .8], pop: 0.55, bob: [.08, 9] }, { o: arrow2(.8, '#1f9d4d'), at: [1.3, 3.1, .8], rot: Math.PI, pop: 1.71, bob: [.08, 9] }, say('ONE SIDE: FAT', 0, 5.65, 0.33, '#e01b1b', { hide: 1.13 }), say('OTHER SIDE: THIN', 0, 5.65, 1.17, '#1f9d4d')] });
}
