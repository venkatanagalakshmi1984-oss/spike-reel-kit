// Mellagaa tippite maatram snaaname: but spin it slowly and it is a bath.
import { Wd, bucketP, clamp01, parkS, say, show, splashP } from './coaster.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => parkS(st, { plain: 1 }), cam: [2.9, 9.6, 8.5], who: [['guy', 0, 2.7, [[0, 'dot up smug UP'], [1.30, 'shock worried open UP']], { z: .6, bob: .02 }]], items: [{ o: bucketP(1.2), at: [1.3, 3.0, .9], mv: [[0.10, 1.10, [0, 4.65, .9]]], rot: 0 }, { o: splashP(1.9), at: [0, 3.2, .4], pop: 1.35, jit: .02 }, say('SPIN IT SLOWLY...', 0, 5.8, 0.20, '#2f7fd0', { hide: 1.30 }), say('IT\'S A BATH!', 0, 5.8, 1.40, '#e01b1b')], f: (t, { I }) => { I[0].g.rotation.z = Math.PI * clamp01((t - 0.40) / .9); }, shake: [1.45] });
}
