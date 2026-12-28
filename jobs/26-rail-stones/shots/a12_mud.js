// Buradalo maa baabai scooter laagaa: like Baabai's scooter in the mud.
import { HOLD, Wd, mudP, say, scootP, show, yard } from './rail.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.7, 8.7], who: [['babai', -.35, 2.7, 'shock worried wavy HOLD +sweat', { z: .8, y: .35, jit: .012 }]], items: [{ o: scootP(2.6), at: [.45, 1.55, 1.1], rot: .22, mv: [[0.03, 1.53, [.45, 1.15, 1.1]]] }, { o: mudP(4.6), at: [0, .55, 1.4] }, say('STUCK IN MUD!', 0, 5.3, 0.23, '#e01b1b')] });
}
