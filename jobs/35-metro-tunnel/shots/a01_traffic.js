// Paina traffic, buildingulu: traffic and buildings above.
import { Wd, arrow2, carPic, cutS, say, show } from './metro.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cutS(st, 860), cam: [3.0, 9.8, 8.7], items: [...['#e63946', '#2f7fd0', '#ffb703'].map((c, i) => ({ o: carPic(1.45, c, ['angry', 'shout', 'angry'][i]), at: [-1.45 + i * 1.45, 2.95, .5 + i * .05], jit: .02, hop: [.04, 8 + i] })), { o: arrow2(.8, '#e01b1b'), at: [-1.2, 4.55, .8], rot: Math.PI / 2, pop: 0.90, bob: [.1, 8] }, say('TRAFFIC ABOVE!', 0, 5.75, 0.40, '#e01b1b')], shake: [1.10] });
}
