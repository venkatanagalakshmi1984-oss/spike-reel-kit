// Idi vinna baabai scooter ki koodaa nitrogen kottinchaadu: Baabai also fills nitrogen in his scooter.
import { Wd, gasP, runS, say, scootP, show } from './ptyre.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => runS(st), cam: [2.9, 9.7, 8.6], who: [['babai', -1.15, 2.8, [[0, 'happy up smile hips'], [2.47, 'happy up grin UP']], { z: 1.1 }]], items: [{ o: scootP(2.5, '#2a9d8f', false, 'happy'), at: [.55, 1.75, .8], hop: [.05, 9] }, { o: gasP('N2', '#2f7fd0', 1.4, 'happy'), at: [2.6, 4.2, .9], mv: [[1.87, 2.57, [.6, 3.6, .9]]] }, say('NITROGEN FOR MY SCOOTER', 0, 5.7, 1.97, '#2f7fd0')] });
}
