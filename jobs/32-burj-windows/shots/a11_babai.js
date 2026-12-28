// Maa baabai laagaa: just like Baabai.
import { Wd, clamp01, homeS, say, show, shutP } from './burjw.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.7, 9.3, 8.4], who: [['babai', 0, 2.9, 'happy up smile hips', { z: .6, bob: 0 }]], items: [{ o: shutP(3.2, '#a8552b', '#8a4a22'), at: [0, .72, 1.2] }, { o: shutP(3.2, '#a8552b', '#8a4a22'), at: [0, -1.2, 1.15] }, say('LIKE MY BABAI!', 0, 5.3, 0.32, '#e01b1b')], f: (t, { A }) => { A[0].a.card.position.y = -1.2 * clamp01((t - 0.08) / .3) + .95 * clamp01((t - 0.63) / .2); } });
}
