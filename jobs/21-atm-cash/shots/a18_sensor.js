// Daarilo oka sensor prati notu mandam kolustundi: a sensor measures how thick every note is.
import { Wd, clamp01, flat, gauge, noteS, say, sensorB, show } from './cash.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const Q = gauge(1.55);
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.8, 8.8], items: [{ o: sensorB(1.9, 'calm'), at: [-.75, 3.75, .7] }, { o: noteS(1.3), at: [-2.6, 2.7, .5], mv: [[1.40, 3.10, [1.2, 2.7, .5], 'lin']] }, { o: Q, at: [.98, 4.0, .8] }, say('A SENSOR', 0, 5.75, 0.90, '#8338ec', { hide: 2.20 }), say('HOW THICK?', 0, 5.75, 2.32, '#2f7fd0')], f: t => Q.userData.set(1.2 - .5 * clamp01((t - 1.90) / .4) + .05 * Math.sin(t * 20)) });
}
