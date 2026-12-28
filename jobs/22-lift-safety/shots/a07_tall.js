// Nijaaniki ettaina building liftlaki: in tall buildings, in real life.
import { Wd, flat, liftB, say, show, tower2 } from './lift.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.8, 8.8], items: [{ o: tower2(2.4, 4.6), at: [0, 2.9, .3] }, { o: liftB(.42, 'none'), at: [0, 1.7, .6], mv: [[0.33, 2.13, [0, 4.3, .6]]] }, say('REAL LIFE', 0, 5.85, 0.28, '#1f9d4d', { hide: 1.03 }), say('TALL BUILDINGS', 0, 5.85, 1.07, '#2f7fd0')] });
}
