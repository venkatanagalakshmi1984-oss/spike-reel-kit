// Irene daggara raajugaari secret photo undi: Irene has the king's secret photo.
import { REACH, Wd, flat, photoK, say, show } from './holmes.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd3e4', '#e0527f'], cam: [2.9, 9.6, 8.6], who: [['irene', -.85, 3.2, [[0, 'dot smug smirk hips'], [1.71, 'happy up smile REACH']], { z: 1.0 }]], items: [{ o: photoK(1.65), at: [.75, 3.55, .8], pop: 1.05, sway: [.05, 6] }, say('SECRET PHOTO', 0, 5.6, 1.71, '#8338ec')] });
}
