// Kaani tarvaata ekkada pettaado marchipoyaadu: rows and rows of the same blue car; Baabai is lost.
import { HOLD, Wd, carPic, hall, say, show } from './park.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  hall(stage);
  return show(stage, dur, { set: 'none', cam: [2.9, 9.8, 9], who: [['babai', 0, 2.7, [[0, 'dot up tache hips'], [1.03, 'shock worried wavy HOLD +sweat'], [1.69, 'shock worried shout UP +sweat']], { z: 1.9, mv: [[0.80, 1.30, -.7], [1.40, 1.90, .7]] }]], items: [...[[-1.35, 3.3, 0], [1.35, 3.3, 0], [-1.2, 4.3, -1.6], [1.2, 4.3, -1.6], [0, 4.0, -2.6]].map(([x, y, z], i) => ({ o: carPic(1.9, '#2f7fd0', 'smug'), at: [x, y, z], pop: 0.10 + i * .12 })), say('WHICH ONE?', 0, 5.8, 1.10, '#ffd23c')] });
}
