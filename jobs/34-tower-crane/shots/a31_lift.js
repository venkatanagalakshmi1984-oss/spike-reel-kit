// Chivariki aa chinnadaanni lift lo dinchestaaru: at last the small one goes down in the lift.
import { Wd, arrow2, flat, liftDoor, say, show, topP } from './crane.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = topP(1.7, 'happy');
  return show(stage, dur, { set: ['flat', '#d8d2f0', '#8f86c9'], cam: [3.0, 9.7, 8.5], items: [{ o: liftDoor(2.9, '30', 'none'), at: [0, 3.0, .3] }, { o: C, at: [0, 2.7, .9], pop: 0.93, hop: [.05, 8] }, { o: arrow2(.8, '#e01b1b'), at: [1.52, 3.0, .9], rot: -Math.PI / 2, pop: 2.03, bob: [.14, 8] }, say('THE SMALL ONE?', 0, 5.8, 0.91, '#2f7fd0', { hide: 1.57 }), say('BY LIFT!', 0, 5.8, 1.61, '#1f9d4d')] });
}
