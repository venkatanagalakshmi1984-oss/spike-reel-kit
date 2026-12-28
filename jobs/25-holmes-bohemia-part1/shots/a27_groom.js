// Gurraalu kadige panivaadilaa vesham vesaadu: he dresses up as a man who washes horses.
import { REACH, Wd, brushP, bucketP, horseF, say, show, stable } from './holmes.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stable(st), cam: [2.9, 9.8, 8.8], who: [['groom', -.85, 3.1, [[0, 'happy up grin wave'], [1.03, 'dot smug smirk REACH']], { z: 1.2 }]], items: [{ o: horseF(1.9, 'look'), at: [1.0, 3.35, .5], sway: [.03, 4] }, { o: brushP(.7), at: [.12, 3.2, 1.5], sway: [.3, 12], pop: 1.03 }, { o: bucketP(.8), at: [-1.65, .75, 1.9] }, say('HORSE WASHER!', 0, 5.65, 1.01, '#1f9d4d')] });
}
