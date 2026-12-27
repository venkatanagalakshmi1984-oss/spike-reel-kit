// Ventane chocolate arichindi, aagu: the chocolate screams STOP.
import { Wd, bar, flat, say, show } from './choco.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd98a', '#ff7a4a'], cam: [3.0, 9.4, 8.5], items: [{ o: bar(2.7, 'shout'), at: [0, 3.1, .5], pop: 0.02, jit: .02 }, say('STOP!', 0, 5.65, 1.50, '#e01b1b')], shake: [[1.50, .11]] });
}
