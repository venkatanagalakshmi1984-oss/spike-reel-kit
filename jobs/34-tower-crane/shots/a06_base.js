// Modata nela meeda gatti concrete punaadi: first a strong concrete base on the ground.
import { BASE, Wd, padP, say, secP, show, soilS } from './crane.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => soilS(st), cam: [3.0, 9.8, 8.6], items: [{ o: padP(3.2), at: [0, 6.6, .5], mv: [[0.90, 1.65, [0, 2.75, .5], 'in']] }, { o: secP(.7), at: [0, 3.55, .4], pop: 2.20 }, say('FIRST, A STRONG BASE', 0, 5.75, 1.66, '#e01b1b')], shake: [1.65] });
}
