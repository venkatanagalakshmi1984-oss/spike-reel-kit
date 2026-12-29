// Ade balance, oori takkeda laagaa: that is balance, like a village weighing scale.
import { Wd, flat, say, show, takP } from './crane.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.4], items: [{ o: takP(3.5), at: [0, 3.1, .5], pop: 0.17, sway: [.07, 4] }, say('THAT IS BALANCE!', 0, 5.75, 0.57, '#1f9d4d')] });
}
