// Policelu leru, nannevaru pattukuntaaru: a policeman picture gets crossed out; Maavayya laughs.
import { WHO, Wd, cross, noPolice, road, say, show } from './plate.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 8.9], who: [['mama', -.95, 3.0, [[0, 'dot smug tache THINK'], [1.07, 'happy up shout hips']], { z: 1.5, bob: .06 }]], items: [{ o: noPolice(1.9), at: [.95, 3.9, .7], pop: 0.02 }, { o: cross(1.45), at: [.95, 3.9, 1.1], pop: 0.53 }, say('WHO CAN CATCH ME?', 0, 5.75, 1.12, '#ffd23c')], shake: [0.57] });
}
