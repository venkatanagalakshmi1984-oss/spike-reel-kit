// Rendu cells teesi ichaadu, ivi vesi choodu: he offers two tiny cells for the big car.
import { Wd, carPic, cell, flat, road, say, show } from './ev.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.8, 9.8, 8.9], who: [['tata', -1.1, 2.9, 'happy smug - PUSH', { z: 1.6 }], ['mama', 1.4, 2.8, [[0, 'dot flat tache hips'], [1.30, 'shock worried wavy UP +sweat']], { z: 1.2 }]], items: [{ o: carPic(2.4, '#33b887', 'sad'), at: [.7, 1.4, -.2] }, ...[0, 1].map(i => ({ o: cell(.42, 'happy', '#e01b1b'), at: [.1 + i * .45, 3.1, 1.9], pop: 0.10 + i * .2, hop: [.1, 9] })), say('TRY THESE!', 0, 5.3, 1.25, '#1f9d4d')] });
}
