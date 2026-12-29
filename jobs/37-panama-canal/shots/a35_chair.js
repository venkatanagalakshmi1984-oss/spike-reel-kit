// Kinda kurcheelo koorchuni neellu vadalandi, paiki vastaa: he sits in a chair below: release the water, I will come up.
import { Wd, chairP, clamp01, homeS, say, show, watF } from './canal.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['tata', 0, 2.3, [[0, 'happy smug - hips'], [1.60, 'happy up - UP']], { z: .8, y: 1.0, bob: .02 }]], items: [{ o: chairP(1.5), at: [0, 1.7, .5] }, { o: watF(6, 3.0), at: [0, -1.6, 1.4], mv: [[1.70, 3.00, [0, .35, 1.4]]] }, say('RELEASE THE WATER!', 0, 5.7, 1.10, '#2f7fd0', { hide: 2.38 }), say('I\'LL COME UP!', 0, 5.7, 2.43, '#e01b1b')], f: (t, { I, A }) => { const u = .55 * clamp01((t - 2.20) / .9); I[0].g.position.y = 1.7 + u; A[0].a.card.position.y = 1.0 + u + .02 * Math.sin(t * 6); } });
}
