// Kinda metro sorangam tavvutunnaaru: below, a metro tunnel is being dug.
import { Wd, cutS, holeP, say, show, sleepB, tbmS } from './metro.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(3.2, 'happy');
  return show(stage, dur, { set: st => cutS(st, 560), cam: [3.0, 9.8, 8.7], items: [{ o: sleepB(1.5), at: [-1.1, 5.0, .6], pulse: [.03, 5] }, { o: holeP(5, 1.35), at: [-3.6, 2.85, .3], mv: [[-0.03, 1.87, [-2.1, 2.85, .3]]] }, { o: M, at: [-1.6, 2.85, .5], mv: [[-0.03, 1.87, [-.1, 2.85, .5]]], jit: .015 }, say('METRO TUNNEL BELOW!', 0, 5.85, 0.51, '#e01b1b', { z: 1.6 })], f: t => M.userData.turn(t * 4), shake: [0.57] });
}
