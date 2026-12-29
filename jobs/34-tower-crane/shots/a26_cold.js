// Digelopu challaaripotundi: by the time he gets down it is cold.
import { Wd, clamp01, ladP, say, show, skyS, teaP } from './crane.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st, '#8fc4e8', '#eaf6ff'), cam: [3.0, 9.6, 8.4], who: [['engineer', -.8, 1.9, 'shock worried open UP +sweat', { z: 1.1, y: 3.2, bob: .05 }]], items: [{ o: ladP(1.0, 6), at: [-.8, 3.0, .5] }, { o: teaP(1.2, true), at: [1.0, 2.3, 1.0], jit: .02 }, say('ALREADY COLD!', 0, 5.75, 0.61, '#2f7fd0')], f: (t, { A }) => { A[0].a.card.position.y = 3.4 - .75 * clamp01((t - 0.07) / 1.8) + .05 * Math.sin(t * 14); } });
}
