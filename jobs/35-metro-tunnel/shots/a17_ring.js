// Tavvagaane venake concrete mukkalato gundrati goda kattestundi: right behind it builds a round wall with concrete pieces.
import { Wd, clamp01, earthS, ringG, say, show } from './metro.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = ringG(3.4, 'happy'); R.userData.set(0);
  return show(stage, dur, { set: st => earthS(st), cam: [3.0, 9.7, 8.4], items: [{ o: R, at: [0, 3.4, .5] }, say('AS SOON AS IT DIGS...', 0, 5.8, 0.11, '#2f7fd0', { hide: 1.43 }), say('CONCRETE PIECES', 0, 5.8, 1.49, '#ff7a1a', { hide: 2.63 }), say('A ROUND WALL!', 0, 5.8, 2.67, '#1f9d4d')], f: t => R.userData.set(clamp01((t - 0.83) / 2.0) * 7), shake: [2.88] });
}
