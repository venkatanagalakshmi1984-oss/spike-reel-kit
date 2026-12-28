// Raaju manushulu aidusaarlu vetikaaru: the king's men search five times.
import { REACH, Wd, baker, beam, clamp01, counter, flat, say, show, torch } from './holmes.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.5, 1.0, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 8.8], who: [['thief', -1.0, 2.9, [[0, 'dot none flat REACH'], [1.77, 'wide none open REACH']], { z: 1.1, mv: [[1.37, 2.67, -.6]] }], ['thief', 1.2, 3.0, 'dot none flat THINK', { z: .7 }]], items: [{ o: beam(2.2, 1.6), at: [1.15, 2.15, 1.35], mv: [[1.37, 2.67, [1.55, 2.15, 1.35]]] }, { o: torch(.62), at: [-.2, 2.15, 1.45], mv: [[1.37, 2.67, [.2, 2.15, 1.45]]] }, { o: C, at: [0, 4.55, .8] }, say('SEARCHED 5 TIMES!', 0, 5.65, 1.49, '#2f7fd0')], f: t => C.userData.set(String(1 + Math.floor(4 * clamp01((t - 0.77) / 1.7)))) });
}
