// Idi vinna taatayya sofa lo koorchuni chetulu kattukunnaadu: Grandpa sits on the sofa with folded arms.
import { ARMS, Wd, homeS, say, show, sofaP } from './trn.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#d9f0e2'), cam: [2.9, 9.6, 8.4], items: [{ o: sofaP(3.6, 'h'), at: [0, 2.55, .6] }, say('GRANDPA HEARD THIS', 0, 5.7, 0.33, '#2f7fd0', { hide: 2.49 }), say('FOLDS HIS ARMS', 0, 5.7, 2.53, '#8338ec')] });
}
