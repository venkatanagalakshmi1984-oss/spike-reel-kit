// Laavugaa unte aagu meeru iddaru unnaaru: too thick, stop, there are two of you.
import { Wd, clamp01, flat, gauge, noteP, say, sensorB, show } from './cash.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const Q = gauge(1.55);
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.6, 8.5], items: [{ o: noteP(2.1, '500', 'worry'), at: [-.35, 2.95, .4], jit: .02 }, { o: noteP(2.1, '500', 'sad'), at: [-.05, 2.5, .6], jit: .02 }, { o: sensorB(1.6, 'angry'), at: [-.85, 4.3, .8], mood: [[0, 'calm'], [0.43, 'angry']] }, { o: Q, at: [.95, 4.2, .8] }, say('STOP!', 0, 5.65, 0.99, '#e01b1b', { hide: 1.43 }), say('TWO OF YOU!', 0, 5.65, 1.48, '#ffd23c')], shake: [[0.99, .1]], f: t => Q.userData.set(.8 - 2.0 * clamp01((t - 0.08) / .4) + .05 * Math.sin(t * 24)) });
}
