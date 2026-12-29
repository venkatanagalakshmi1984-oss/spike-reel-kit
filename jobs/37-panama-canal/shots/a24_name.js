// Vaati muddu peru mule: their pet name is mule.
import { Wd, engM, flat, say, show, tagN } from './canal.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.5, 8.3], items: [{ o: engM(2.5, 'smug'), at: [0, 2.95, .5], hop: [.05, 8] }, { o: tagN('MULE', 1.9), at: [0, 4.65, .8], pop: 1.32 }, say('THEIR PET NAME?', 0, 5.75, 0.41, '#8338ec')], shake: [1.37] });
}
