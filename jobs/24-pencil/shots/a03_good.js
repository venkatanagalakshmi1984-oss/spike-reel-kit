// Manchi prasna: good question.
import { Wd, classS, say, show } from './pencil.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => classS(st, '?'), cam: [2.9, 9.4, 8.5], who: [['guy', 0, 3.1, 'happy smug grin ONE shirt:#ffb703', { z: 1.2 }]], items: [say('GOOD QUESTION!', 0, 5.7, 0.23, '#1f9d4d')] });
}
