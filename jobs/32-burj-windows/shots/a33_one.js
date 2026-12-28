// Taatayya okka kitikee tudichi annaadu: Taatayya cleans one window.
import { REACH, Wd, homeS, say, show, sqzP, winP } from './burjw.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['tata', -.95, 3.0, 'happy up - REACH', { z: 1.1 }]], items: [{ o: winP(1.75, 'sad', 1), at: [.85, 2.8, .4], hide: 1.60 }, { o: winP(1.75, 'happy'), at: [.85, 2.8, .4], pop: 1.60 }, { o: sqzP(.9), at: [.5, 3.6, 1.0], mv: [[0.40, 0.80, [1.1, 3.3, 1.0]], [0.80, 1.20, [.5, 3.0, 1.0]], [1.20, 1.60, [1.1, 2.6, 1.0]]], hide: 1.60 }, say('ONE WINDOW', 0, 5.65, 0.92, '#1f9d4d')] });
}
