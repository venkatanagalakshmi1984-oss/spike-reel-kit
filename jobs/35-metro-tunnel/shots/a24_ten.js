// Rojuki sumaaru padi meeterlu: about ten metres a day.
import { Wd, clamp01, counter, cutS, holeP, say, show, tbmS } from './metro.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.0, .9, '#14181c', '#ffd23c'), M = tbmS(3.0, 'happy');
  return show(stage, dur, { set: st => cutS(st, 560), cam: [3.0, 9.7, 8.5], items: [{ o: holeP(5, 1.3), at: [-3.4, 2.75, .3], mv: [[0.47, 3.07, [-2.7, 2.75, .3]]] }, { o: M, at: [-1.6, 2.75, .5], mv: [[0.47, 3.07, [-.9, 2.75, .5]]], jit: .012 }, { o: C, at: [.75, 4.35, .9], pop: 1.31 }, say('ONE DAY', 0, 5.8, 0.17, '#2f7fd0', { hide: 1.87 }), say('ABOUT 10 METRES', 0, 5.8, 1.97, '#e01b1b')], f: t => { M.userData.turn(t * 4); C.userData.set(Math.round(10 * clamp01((t - 1.37) / 1.0)) + ' m'); } });
}
