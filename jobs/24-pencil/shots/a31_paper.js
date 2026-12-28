// Idantaa raasi tammudu paper ichchaadu: my brother writes all this and hands in the paper.
import { REACH, Wd, classS, paperP, say, show } from './pencil.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => classS(st, 'EXAM'), cam: [2.9, 9.8, 8.7], who: [['guy', -1.0, 2.7, 'happy smug grin REACH shirt:#ffb703', { z: 1.2 }], ['lady', 1.15, 3.1, 'dot up smile REACH', { z: .8 }]], items: [{ o: paperP(.85), at: [-.4, 3.45, 1.5], mv: [[1.20, 1.90, [.35, 3.55, 1.5]]], sway: [.06, 7] }, say('ALL WRITTEN!', 0, 5.75, 0.40, '#1f9d4d')] });
}
