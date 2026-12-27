// Paapaayiki modati muddalaa jaagrattagaa istaaru: like a baby's first spoon of food, slowly.
import { Wd, baby, heart, room, say, show, spoon } from './ev.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['room'], cam: [2.9, 9.6, 8.8], items: [{ o: baby(2.6), at: [.7, 3.0, .8], bob: [.05, 6], hide: 1.90 }, { o: baby(2.6, false), at: [.7, 3.0, .8], pop: 1.90, hop: [.1, 9] }, { o: spoon(1.7), at: [-3.0, 3.0, 1.5], mv: [[0.30, 1.85, [-.35, 2.78, 1.5], '']], bob: [.08, 5], hide: 1.90 }, say('SLOWLY...', -.2, 5.5, 0.90, '#ffd23c'), { o: heart(.8), at: [-.9, 4.3, 1.4], pop: 2.00, hop: [.15, 9] }] });
}
