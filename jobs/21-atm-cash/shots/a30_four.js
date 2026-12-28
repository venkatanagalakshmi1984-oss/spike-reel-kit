// Ante naaluge fix: four it is.
import { Wd, flat, pinB, say, show, tick } from './cash.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.4, 8.4], items: [{ o: pinB(4, 3.3), at: [0, 3.4, .6], pop: 0.13, pulse: [.03, 10] }, { o: tick(1.3), at: [1.0, 2.35, 1.0], pop: 1.37 }, say('4 NUMBERS: FIXED!', 0, 5.5, 0.79, '#1f9d4d')], shake: [[1.37, .08]] });
}
